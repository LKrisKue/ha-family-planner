"""The shopping list as a todo entity – for Assist ("Setz Milch auf die Einkaufsliste"), cards and automations."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from homeassistant.components.todo import TodoItem, TodoItemStatus, TodoListEntity, TodoListEntityFeature
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.event import async_track_point_in_time
from homeassistant.util import dt as dt_util

from . import PlannerConfigEntry
from .const import CATEGORIES, DOMAIN
from .logic.chores import occurrences_on
from .logic.quantity import parse_shopping_input
from .store import PlannerStore, ShoppingEntry


def _rank(category: str) -> int:
    return CATEGORIES.index(category) if category in CATEGORIES else len(CATEGORIES)


async def async_setup_entry(
    hass: HomeAssistant, entry: PlannerConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities(
        [ShoppingListEntity(entry.runtime_data, entry.entry_id), ChoresTodayEntity(entry.runtime_data, entry.entry_id)]
    )


class ShoppingListEntity(TodoListEntity):
    """Open items in the walking order of the supermarket, then the trolley."""

    _attr_has_entity_name = True
    _attr_translation_key = "shopping_list"
    _attr_should_poll = False
    _attr_supported_features = (
        TodoListEntityFeature.CREATE_TODO_ITEM
        | TodoListEntityFeature.UPDATE_TODO_ITEM
        | TodoListEntityFeature.DELETE_TODO_ITEM
        | TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM
    )

    def __init__(self, store: PlannerStore, entry_id: str) -> None:
        self._store = store
        self._attr_unique_id = f"{entry_id}_shopping_list"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=store.family.get("name") or "Familienplaner",
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        @callback
        def changed(change: dict[str, Any]) -> None:
            if change["collection"] == "shopping_items":
                self.async_write_ha_state()

        self.async_on_remove(self._store.async_listen(changed))

    @property
    def todo_items(self) -> list[TodoItem]:
        items = sorted(
            self._store.shopping.values(),
            key=lambda i: (i["checked"], _rank(i["category"]), i["created_at"]),
        )
        return [
            TodoItem(
                uid=i["id"],
                summary=i["name"],
                description=i["quantity"],
                status=TodoItemStatus.COMPLETED if i["checked"] else TodoItemStatus.NEEDS_ACTION,
            )
            for i in items
        ]

    async def async_create_todo_item(self, item: TodoItem) -> None:
        text = item.summary or ""
        if item.description:
            # "Milch" with description "2 l" from a card: the description is the amount
            created = self._store.async_add_shopping([ShoppingEntry(text, item.description)])
        else:
            created = self._store.async_add_shopping_text(text)
        if item.status == TodoItemStatus.COMPLETED:
            for i in created:
                self._store.async_set_checked(i["id"], True)

    async def async_update_todo_item(self, item: TodoItem) -> None:
        if item.uid is None or item.uid not in self._store.shopping:
            return
        current = self._store.shopping[item.uid]
        fields: dict[str, Any] = {}
        if item.summary and item.summary != current["name"]:
            name, quantity = parse_shopping_input(item.summary)
            fields["name"] = name
            if quantity:
                fields["quantity"] = quantity
        if item.description != current["quantity"] and "quantity" not in fields:
            fields["quantity"] = item.description
        if fields:
            self._store.async_update_shopping(item.uid, fields)
        if item.status is not None:
            self._store.async_set_checked(item.uid, item.status == TodoItemStatus.COMPLETED)

    async def async_delete_todo_items(self, uids: list[str]) -> None:
        self._store.async_delete_shopping(uids)


class ChoresTodayEntity(TodoListEntity):
    """Today's chores of the whole family – tick them off from a card or by voice.

    The summary names whose turn it is ("Zimmer aufräumen (Mila)"); the list is fixed by the
    planner, so only ticking off is offered here.
    """

    _attr_has_entity_name = True
    _attr_translation_key = "chores_today"
    _attr_should_poll = False
    _attr_supported_features = TodoListEntityFeature.UPDATE_TODO_ITEM

    def __init__(self, store: PlannerStore, entry_id: str) -> None:
        self._store = store
        self._attr_unique_id = f"{entry_id}_chores_today"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=store.family.get("name") or "Familienplaner",
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        @callback
        def changed(change: dict[str, Any]) -> None:
            if change["collection"] in ("chores", "completions", "members"):
                self.async_write_ha_state()

        self.async_on_remove(self._store.async_listen(changed))
        self._schedule_midnight()

    @callback
    def _schedule_midnight(self) -> None:
        @callback
        def tick(_now: Any) -> None:
            self.async_write_ha_state()
            self._schedule_midnight()

        midnight = dt_util.start_of_local_day() + timedelta(days=1, seconds=1)
        self.async_on_remove(async_track_point_in_time(self.hass, tick, midnight))

    def _occurrences(self) -> list[dict[str, Any]]:
        today = dt_util.now().date().isoformat()
        return occurrences_on(
            today, list(self._store.chores.values()), self._store.completions, set(self._store.members), include_overdue=True
        )

    @property
    def todo_items(self) -> list[TodoItem]:
        items = []
        for o in self._occurrences():
            who = self._store.members.get(o["assignee_id"] or "", {}).get("name")
            items.append(
                TodoItem(
                    uid=o["key"],
                    summary=f"{o['chore']['title']} ({who})" if who else o["chore"]["title"],
                    status=TodoItemStatus.COMPLETED if o["completion"] else TodoItemStatus.NEEDS_ACTION,
                )
            )
        return items

    async def async_update_todo_item(self, item: TodoItem) -> None:
        if not item.uid or item.status is None:
            return
        chore_id, _, due = item.uid.partition("|")
        if chore_id in self._store.chores:
            self._store.async_set_done(chore_id, due, item.status == TodoItemStatus.COMPLETED)
