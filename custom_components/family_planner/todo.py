"""The shopping list as a todo entity – for Assist ("Setz Milch auf die Einkaufsliste"), cards and automations."""

from __future__ import annotations

from typing import Any

from homeassistant.components.todo import TodoItem, TodoItemStatus, TodoListEntity, TodoListEntityFeature
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import PlannerConfigEntry
from .const import CATEGORIES, DOMAIN
from .logic.quantity import parse_shopping_input
from .store import PlannerStore, ShoppingEntry


def _rank(category: str) -> int:
    return CATEGORIES.index(category) if category in CATEGORIES else len(CATEGORIES)


async def async_setup_entry(
    hass: HomeAssistant, entry: PlannerConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities([ShoppingListEntity(entry.runtime_data, entry.entry_id)])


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
