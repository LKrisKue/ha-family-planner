"""Writes each person's chores of the next days into a to-do list of theirs, e.g. iOS reminders.

One list per person (family["chore_lists"]). Each round:
- every chore occurrence of that person from today to 6 days ahead (and one-offs still open)
  should be an item "🧹 Zimmer aufräumen" due that day; ticked off when done in the planner;
- items this sync created and that are no longer wanted (day passed, moved, deleted) are removed;
- ticking an item off in iOS (or un-ticking it) does the same in the planner, stars included.
Only items created here are touched (`store.chore_sync_known`: entity → key → uid and last seen state).
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from datetime import timedelta
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import async_call_later, async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.start import async_at_started
from homeassistant.util import dt as dt_util

from .logic.chores import occurrences_on

if TYPE_CHECKING:
    from .store import PlannerStore

_LOGGER = logging.getLogger(__name__)

DAYS = 7
POLL = timedelta(seconds=60)
DEBOUNCE = 2.0
OPEN = "needs_action"
DONE = "completed"


class ChoreListSync:
    def __init__(self, hass: HomeAssistant, store: PlannerStore) -> None:
        self.hass = hass
        self.store = store
        self._lock = asyncio.Lock()
        self._unsubs: list[Callable[[], None]] = []
        self._remote_unsub: Callable[[], None] | None = None
        self._pending: Callable[[], None] | None = None
        self._applying = False
        self.errors: dict[str, str] = {}

    def _targets(self) -> dict[str, str]:
        """entity_id → member_id"""
        members = self.store.members
        return {t["entity_id"]: t["member_id"] for t in self.store.family.get("chore_lists", []) if t["member_id"] in members}

    @callback
    def async_start(self) -> None:
        @callback
        def store_changed(change: dict[str, Any]) -> None:
            if self._applying:
                return
            if change["collection"] in ("chores", "completions", "members"):
                self.async_schedule()
            elif change["collection"] == "family":
                self._follow_remote()
                self.async_schedule()

        self._unsubs = [
            self.store.async_listen(store_changed),
            # Also moves the window on after midnight
            async_track_time_interval(self.hass, lambda _now: self.async_schedule(), POLL),
            async_at_started(self.hass, lambda _hass: self.async_schedule()),
        ]
        self._follow_remote()

    @callback
    def _follow_remote(self) -> None:
        if self._remote_unsub:
            self._remote_unsub()
            self._remote_unsub = None
        targets = list(self._targets())
        if targets:
            self._remote_unsub = async_track_state_change_event(self.hass, targets, lambda _e: self.async_schedule())

    @callback
    def async_stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs = []
        if self._remote_unsub:
            self._remote_unsub()
            self._remote_unsub = None
        if self._pending:
            self._pending()
            self._pending = None

    @callback
    def async_schedule(self) -> None:
        if self._pending:
            self._pending()

        @callback
        def run(_now: Any) -> None:
            self._pending = None
            self.hass.async_create_task(self.async_sync(), eager_start=False)

        self._pending = async_call_later(self.hass, DEBOUNCE, run)

    # ─── One round ──────────────────────────────────────────────────────────

    async def async_sync(self) -> None:
        async with self._lock:
            targets = self._targets()
            known_all = self.store.chore_sync_known
            # A list no longer chosen: forget its links (its items stay, they are the user's now)
            for entity_id in list(known_all):
                if entity_id not in targets:
                    del known_all[entity_id]
            for entity_id, member_id in targets.items():
                try:
                    await self._sync_list(entity_id, member_id)
                    self.errors.pop(entity_id, None)
                except HomeAssistantError as err:
                    if self.errors.get(entity_id) != str(err):
                        _LOGGER.warning("Aufgaben nach %s übertragen nicht möglich: %s", entity_id, err)
                    self.errors[entity_id] = str(err)
            self.store.async_save_later()

    def _wanted(self, member_id: str) -> dict[str, dict[str, Any]]:
        store = self.store
        today = dt_util.now().date()
        member_ids = set(store.members)
        chores = list(store.chores.values())
        wanted: dict[str, dict[str, Any]] = {}
        for offset in range(DAYS):
            day = (today + timedelta(days=offset)).isoformat()
            for o in occurrences_on(day, chores, store.completions, member_ids, include_overdue=offset == 0):
                if o["assignee_id"] != member_id:
                    continue
                chore = o["chore"]
                wanted[o["key"]] = {
                    "summary": f"{chore['emoji']} {chore['title']}",
                    # Overdue one-offs are due today
                    "due": max(o["date"], today.isoformat()),
                    "status": DONE if o["completion"] else OPEN,
                    "chore_id": chore["id"],
                    "date": o["date"],
                }
        return wanted

    async def _read(self, entity_id: str) -> dict[str, dict[str, Any]]:
        response = await self.hass.services.async_call(
            "todo", "get_items", {}, target={"entity_id": entity_id}, blocking=True, return_response=True
        )
        items = (response or {}).get(entity_id, {}).get("items", [])
        return {i["uid"]: i for i in items if i.get("uid")}

    async def _call(self, entity_id: str, service: str, data: dict[str, Any]) -> None:
        await self.hass.services.async_call("todo", service, data, target={"entity_id": entity_id}, blocking=True)

    async def _sync_list(self, entity_id: str, member_id: str) -> None:
        store = self.store
        known: dict[str, dict[str, Any]] = store.chore_sync_known.setdefault(entity_id, {})
        remote = await self._read(entity_id)
        wanted = self._wanted(member_id)

        # 1. Ticked off (or un-ticked) over there since the last round → same here
        self._applying = True
        try:
            for key, link in list(known.items()):
                item = remote.get(link["uid"])
                if item is None or key not in wanted:
                    continue
                status = item.get("status") or OPEN
                if status != link["status"] and status != wanted[key]["status"]:
                    chore = store.chores.get(wanted[key]["chore_id"])
                    if chore:
                        store.async_set_done(chore["id"], wanted[key]["date"], status == DONE, member_id)
                        wanted[key]["status"] = status
        finally:
            self._applying = False

        # 2. Write what should be there
        wrote = False
        for key, want in wanted.items():
            link = known.get(key)
            item = remote.get(link["uid"]) if link else None
            if item is None:
                if want["status"] == DONE:
                    continue  # done before it ever got there
                await self._call(entity_id, "add_item", {"item": want["summary"], "due_date": want["due"]})
                wrote = True
                known.pop(key, None)
                continue
            data: dict[str, Any] = {}
            if item.get("summary") != want["summary"]:
                data["rename"] = want["summary"]
            if (item.get("due") or "")[:10] != want["due"]:
                data["due_date"] = want["due"]
            if (item.get("status") or OPEN) != want["status"]:
                data["status"] = want["status"]
            if data:
                await self._call(entity_id, "update_item", {"item": link["uid"], **data})
                wrote = True

        # 3. Created here, no longer wanted (day over, moved to someone else, chore deleted)
        stale = [link["uid"] for key, link in known.items() if key not in wanted and link["uid"] in remote]
        if stale:
            await self._call(entity_id, "remove_item", {"item": stale})
            wrote = True
        for key in [k for k in known if k not in wanted]:
            del known[key]

        if wrote:
            remote = await self._read(entity_id)
        # 4. Link new items (same text and due day, not linked yet) and remember what is there now
        linked = {link["uid"] for link in known.values()}
        for key, want in wanted.items():
            if key in known and known[key]["uid"] in remote:
                continue
            match = next(
                (
                    uid
                    for uid, item in remote.items()
                    if uid not in linked and item.get("summary") == want["summary"] and (item.get("due") or "")[:10] == want["due"]
                ),
                None,
            )
            if match:
                known[key] = {"uid": match}
                linked.add(match)
            else:
                known.pop(key, None)
        for key, link in known.items():
            item = remote.get(link["uid"], {})
            link["status"] = item.get("status") or OPEN
