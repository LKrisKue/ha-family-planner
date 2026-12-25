"""Keeps the shopping list in step with another to-do list in Home Assistant, e.g. Bring!.

Bring! (or any to-do integration) is only reached through its to-do entity, so no account
data is needed here. Both sides may change at any time; each sync round does:

1. pull  – what changed on the other list since the last round (compared with `known`, the
           other list as seen last time) is applied here: new, renamed, ticked off, removed.
2. push  – the shopping list is written there: new items are added, changes and ticks are
           sent, items deleted here are removed there (if they are still open there).

Items are linked through `remote_uid` on the shopping item. Changes made by the sync itself
are not sent back (`_applying`).
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable, Iterator
from contextlib import contextmanager
from datetime import timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.components.todo import TodoListEntityFeature
from homeassistant.const import ATTR_SUPPORTED_FEATURES
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import async_call_later, async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.start import async_at_started

from .logic.shopping import normalize

if TYPE_CHECKING:
    from .store import PlannerStore

_LOGGER = logging.getLogger(__name__)

# Bring! itself is asked by Home Assistant about every 90 seconds; reading the entity is local
POLL = timedelta(seconds=60)
DEBOUNCE = 1.0
OPEN = "needs_action"
DONE = "completed"


def _snapshot(item: dict[str, Any]) -> dict[str, Any]:
    return {
        "summary": (item.get("summary") or "").strip(),
        "description": (item.get("description") or "").strip(),
        "status": item.get("status") or OPEN,
    }


class ShoppingSync:
    """Two-way sync of the family's shopping list with one other to-do entity."""

    def __init__(self, hass: HomeAssistant, store: PlannerStore) -> None:
        self.hass = hass
        self.store = store
        self._lock = asyncio.Lock()
        self._applying = False
        self._unsubs: list[Callable[[], None]] = []
        self._pending: Callable[[], None] | None = None
        self.last_error: str | None = None

    @property
    def entity_id(self) -> str | None:
        return self.store.family.get("shopping_sync")

    # ─── Starting and stopping ────────────────────────────────────────────

    @callback
    def async_start(self) -> None:
        entity_id = self.entity_id
        if not entity_id:
            return

        @callback
        def store_changed(change: dict[str, Any]) -> None:
            if change["collection"] == "shopping_items" and not self._applying:
                self.async_schedule()

        @callback
        def remote_changed(_event: Event) -> None:
            self.async_schedule()

        self._unsubs = [
            self.store.async_listen(store_changed),
            async_track_state_change_event(self.hass, [entity_id], remote_changed),
            async_track_time_interval(self.hass, lambda _now: self.async_schedule(), POLL),
            # Bring! may load after the family planner: first round once everything has started
            async_at_started(self.hass, lambda _hass: self.async_schedule()),
        ]

    @callback
    def async_stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs = []
        if self._pending:
            self._pending()
            self._pending = None

    async def async_set_target(self, entity_id: str | None) -> None:
        """Choose the other list (None = no sync). Links to an earlier list are dropped."""
        self.async_stop()
        async with self._lock:
            with self._apply():
                for item in list(self.store.shopping.values()):
                    if item.get("remote_uid"):
                        self.store.async_link_shopping(item["id"], None)
            self.store.async_set_shopping_sync(entity_id)
            self.store.sync_known = {}
            self.last_error = None
        if entity_id:
            self.async_start()
            await self.async_sync()

    @callback
    def async_schedule(self) -> None:
        """Several changes in a row (e.g. a recipe's ingredients) become one round."""
        if self._pending:
            self._pending()

        @callback
        def run(_now: Any) -> None:
            self._pending = None
            self.hass.async_create_task(self.async_sync(), eager_start=False)

        self._pending = async_call_later(self.hass, DEBOUNCE, run)

    # ─── One round ──────────────────────────────────────────────────────────

    async def async_sync(self) -> None:
        entity_id = self.entity_id
        if not entity_id:
            return
        async with self._lock:
            try:
                remote = await self._read(entity_id)
                self._pull(remote)
                if await self._push(entity_id, remote):
                    remote = await self._read(entity_id)
                    self._link_new(remote)
                self.store.sync_known = {uid: _snapshot(r) for uid, r in remote.items()}
                self.store.async_save_later()
                self.last_error = None
            except HomeAssistantError as err:
                # E.g. Bring! not loaded yet or offline: next round tries again
                if self.last_error != str(err):
                    _LOGGER.warning("Abgleich mit %s nicht möglich: %s", entity_id, err)
                self.last_error = str(err)

    @contextmanager
    def _apply(self) -> Iterator[None]:
        self._applying = True
        try:
            yield
        finally:
            self._applying = False

    def _descriptions(self, entity_id: str) -> bool:
        """Can the other list keep a quantity next to the name? (Bring!: "2 l" under "Milch")"""
        state = self.hass.states.get(entity_id)
        features = state.attributes.get(ATTR_SUPPORTED_FEATURES, 0) if state else 0
        return bool(features & TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM)

    async def _read(self, entity_id: str) -> dict[str, dict[str, Any]]:
        response = await self.hass.services.async_call(
            "todo", "get_items", {}, target={"entity_id": entity_id}, blocking=True, return_response=True
        )
        items = (response or {}).get(entity_id, {}).get("items", [])
        return {i["uid"]: i for i in items if i.get("uid") and (i.get("summary") or "").strip()}

    def _linked(self) -> dict[str, dict[str, Any]]:
        return {i["remote_uid"]: i for i in self.store.shopping.values() if i.get("remote_uid")}

    def _pull(self, remote: dict[str, dict[str, Any]]) -> None:
        store = self.store
        known = store.sync_known
        quantities = self._descriptions(self.entity_id or "")
        linked = self._linked()
        with self._apply():
            for uid, raw in remote.items():
                item = _snapshot(raw)
                if known.get(uid) == item:
                    continue
                local = linked.get(uid)
                done = item["status"] == DONE
                quantity = item["description"] or None
                if local:
                    fields: dict[str, Any] = {}
                    if normalize(item["summary"]) != normalize(local["name"]):
                        fields["name"] = item["summary"]
                    if quantities and quantity != local.get("quantity"):
                        fields["quantity"] = quantity
                    if fields:
                        store.async_update_shopping(local["id"], fields)
                    if done != local["checked"]:
                        store.async_set_checked(local["id"], done)
                elif not done:
                    # New over there (or put back on the list): an open item of the same name here, or a new one
                    key = normalize(item["summary"])
                    match = next(
                        (i for i in store.shopping.values() if not i["checked"] and not i.get("remote_uid") and normalize(i["name"]) == key),
                        None,
                    )
                    if match is None:
                        touched = store.async_add_shopping_entries(item["summary"], quantity if quantities else None)
                        match = touched[0] if touched else None
                    elif quantities and quantity and quantity != match.get("quantity"):
                        store.async_update_shopping(match["id"], {"quantity": quantity})
                    if match:
                        store.async_link_shopping(match["id"], uid)
                linked = self._linked()
            # Removed over there: gone here too, unless it was already in the trolley
            for uid in set(known) - set(remote):
                local = linked.get(uid)
                if not local:
                    continue
                if local["checked"]:
                    store.async_link_shopping(local["id"], None)
                else:
                    store.async_delete_shopping([local["id"]])

    async def _push(self, entity_id: str, remote: dict[str, dict[str, Any]]) -> bool:
        """Writes changes there; True when something was written (the list is read again afterwards)."""
        quantities = self._descriptions(entity_id)
        linked = self._linked()
        wrote = False

        async def call(service: str, data: dict[str, Any]) -> None:
            nonlocal wrote
            wrote = True
            await self.hass.services.async_call("todo", service, data, target={"entity_id": entity_id}, blocking=True)

        for local in list(self.store.shopping.values()):
            uid = local.get("remote_uid")
            status = DONE if local["checked"] else OPEN
            quantity = local.get("quantity") or ""
            if uid and uid in remote:
                there = _snapshot(remote[uid])
                data: dict[str, Any] = {}
                # Bring! replaces a renamed item by a new one (new uid): only rename real changes
                if normalize(there["summary"]) != normalize(local["name"]):
                    data["rename"] = local["name"]
                if quantities and there["description"] != quantity:
                    data["description"] = quantity
                if there["status"] != status:
                    data["status"] = status
                if data:
                    await call("update_item", {"item": uid, **data})
            elif not uid and not local["checked"]:
                await call("add_item", {"item": local["name"], **({"description": quantity} if quantities and quantity else {})})
        # Deleted here while still open there
        for uid, raw in remote.items():
            if uid not in linked and uid in self.store.sync_known and _snapshot(raw)["status"] == OPEN:
                await call("remove_item", {"item": [uid]})
        return wrote

    def _link_new(self, remote: dict[str, dict[str, Any]]) -> None:
        """Items just added there – or renamed, which Bring! does with a new uid – are linked by name."""
        linked = self._linked()
        free = {normalize(r["summary"]): uid for uid, r in remote.items() if uid not in linked}
        with self._apply():
            for local in list(self.store.shopping.values()):
                if local.get("remote_uid") in remote:
                    continue
                uid = free.pop(normalize(local["name"]), None)
                if uid:
                    self.store.async_link_shopping(local["id"], uid)
