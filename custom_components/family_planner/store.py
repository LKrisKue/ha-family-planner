"""Local data of the family planner: one JSON file in .storage, changes pushed to listeners.

Every change goes through this class. It validates nothing itself beyond the
business rules – the WebSocket schemas check shapes and limits – but it is the
only place that writes, so the panel, the todo entity and Assist behave alike.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any
from uuid import uuid4

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import CATEGORIES, DOMAIN, MAX_EVENTS, MAX_SHOPPING_ITEMS, MAX_SUGGESTIONS, STORAGE_VERSION
from .logic.events import day_before, parse_moment
from .logic.quantity import merge_quantities, parse_shopping_input
from .logic.shopping import capitalize, guess_category, normalize

# Collections are dicts keyed by id (suggestions: by normalized name)
COLLECTIONS = ("members", "shopping_items", "shopping_suggestions", "events")

type Change = dict[str, Any]
type Listener = Callable[[Change], None]


class PlannerError(Exception):
    """A request that breaks a rule; the message is shown to the user."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code


@dataclass
class ShoppingEntry:
    name: str
    quantity: str | None = None
    category: str | None = None


def _now() -> str:
    return dt_util.utcnow().isoformat()


def _new_id() -> str:
    return uuid4().hex


class PlannerStore:
    """Holds and saves all data of one family."""

    def __init__(self, hass: HomeAssistant, entry_id: str, family_name: str) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, f"{DOMAIN}.{entry_id}")
        self._listeners: set[Listener] = set()
        # calendars: Home Assistant calendars shown in the panel, each optionally belonging to a member
        self.family: dict[str, Any] = {"name": family_name, "calendars": []}
        self.data: dict[str, dict[str, dict[str, Any]]] = {c: {} for c in COLLECTIONS}

    # ─── Loading, saving, listening ────────────────────────────────────────

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if not stored:
            return
        self.family = {**self.family, **stored.get("family", {})}
        for collection in COLLECTIONS:
            self.data[collection] = dict(stored.get(collection, {}))

    def _serialize(self) -> dict[str, Any]:
        return {"family": self.family, **self.data}

    async def async_flush(self) -> None:
        await self._store.async_save(self._serialize())

    async def async_remove(self) -> None:
        await self._store.async_remove()

    @callback
    def async_listen(self, listener: Listener) -> Callable[[], None]:
        self._listeners.add(listener)
        return lambda: self._listeners.discard(listener)

    @callback
    def _changed(self, change: Change) -> None:
        self._store.async_delay_save(self._serialize, 1)
        for listener in list(self._listeners):
            listener(change)

    @callback
    def _upsert(self, collection: str, key: str, item: dict[str, Any]) -> dict[str, Any]:
        self.data[collection][key] = item
        self._changed({"collection": collection, "op": "upsert", "key": key, "item": item})
        return item

    @callback
    def _delete(self, collection: str, key: str) -> None:
        if self.data[collection].pop(key, None) is not None:
            self._changed({"collection": collection, "op": "delete", "key": key})

    def snapshot(self) -> dict[str, Any]:
        return {"family": self.family, **{c: list(self.data[c].values()) for c in COLLECTIONS}}

    # ─── Family and members ────────────────────────────────────────────────

    @property
    def members(self) -> dict[str, dict[str, Any]]:
        return self.data["members"]

    def member_for_user(self, user_id: str | None) -> dict[str, Any] | None:
        if not user_id:
            return None
        return next((m for m in self.members.values() if m.get("user_id") == user_id), None)

    def has_adult(self) -> bool:
        return any(m["role"] == "adult" for m in self.members.values())

    @callback
    def async_set_family(self, name: str) -> None:
        self.family = {**self.family, "name": name.strip()}
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_save_member(self, fields: dict[str, Any]) -> dict[str, Any]:
        member_id = fields.get("id") or _new_id()
        old = self.members.get(member_id)
        if fields.get("id") and old is None:
            raise PlannerError("not_found", "Profil nicht gefunden")
        user_id = fields.get("user_id", old.get("user_id") if old else None)
        if user_id:
            other = self.member_for_user(user_id)
            if other and other["id"] != member_id:
                raise PlannerError("user_taken", f"Dieser Benutzer gehört schon zu {other['name']}")
        member = {
            "id": member_id,
            "name": fields["name"].strip(),
            "avatar": fields["avatar"],
            "color": fields["color"],
            # A profile with a Home Assistant user is always an adult
            "role": "adult" if user_id else fields["role"],
            "user_id": user_id or None,
            "created_at": old["created_at"] if old else _now(),
        }
        if old and old["role"] == "adult" and member["role"] != "adult" and not self._other_adult(member_id):
            raise PlannerError("last_adult", "Mindestens ein Erwachsener muss bleiben")
        return self._upsert("members", member_id, member)

    def _other_adult(self, member_id: str) -> bool:
        return any(m["role"] == "adult" and m["id"] != member_id for m in self.members.values())

    @callback
    def async_delete_member(self, member_id: str) -> None:
        member = self.members.get(member_id)
        if member is None:
            return
        if member["role"] == "adult" and not self._other_adult(member_id):
            raise PlannerError("last_adult", "Mindestens ein Erwachsener muss bleiben")
        self._delete("members", member_id)

    @callback
    def async_set_calendars(self, calendars: list[dict[str, Any]]) -> None:
        members = self.members
        self.family = {
            **self.family,
            "calendars": [
                {**c, "member_id": c.get("member_id") if c.get("member_id") in members else None} for c in calendars
            ],
        }
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    def known_member(self, member_id: str | None) -> str | None:
        """Ids sent by the panel (active profile) are only kept if the profile exists."""
        return member_id if member_id in self.members else None

    # ─── Shopping ──────────────────────────────────────────────────────────

    @property
    def shopping(self) -> dict[str, dict[str, Any]]:
        return self.data["shopping_items"]

    @property
    def suggestions(self) -> dict[str, dict[str, Any]]:
        return self.data["shopping_suggestions"]

    def _find_item(self, key: str, checked: bool) -> dict[str, Any] | None:
        return next(
            (i for i in self.shopping.values() if i["checked"] == checked and normalize(i["name"]) == key),
            None,
        )

    def _shopping_item(self, item_id: str) -> dict[str, Any]:
        item = self.shopping.get(item_id)
        if item is None:
            raise PlannerError("not_found", "Eintrag nicht gefunden")
        return item

    @callback
    def _learn(self, name: str, category: str, count: bool = True) -> None:
        """Remembers name and category for suggestions and future guesses."""
        key = normalize(name)
        old = self.suggestions.get(key)
        if old is None and len(self.suggestions) >= MAX_SUGGESTIONS:
            # Forget the least used one to make room
            least = min(self.suggestions.values(), key=lambda s: (s["use_count"], s["last_used"]))
            self._delete("shopping_suggestions", least["key"])
        self._upsert(
            "shopping_suggestions",
            key,
            {
                "key": key,
                "name": capitalize(name),
                "category": category,
                "use_count": (old["use_count"] if old else 0) + (1 if count else 0),
                "last_used": _now() if count or old is None else old["last_used"],
            },
        )

    @callback
    def async_add_shopping(
        self, entries: list[ShoppingEntry], mode: str = "replace", by: str | None = None
    ) -> list[dict[str, Any]]:
        """Adds entries; mode 'replace': a given amount replaces the old one, 'merge': amounts add up."""
        by = self.known_member(by)
        touched: list[dict[str, Any]] = []
        for entry in entries:
            name = capitalize(entry.name)
            if not name:
                continue
            key = normalize(name)
            open_item = self._find_item(key, checked=False)
            if open_item:
                quantity = (
                    merge_quantities(open_item["quantity"], entry.quantity)
                    if mode == "merge"
                    else entry.quantity or open_item["quantity"]
                )
                if quantity != open_item["quantity"]:
                    open_item = self._upsert("shopping_items", open_item["id"], {**open_item, "quantity": quantity})
                touched.append(open_item)
                continue
            # In the trolley → bring it back instead of adding it twice
            done = self._find_item(key, checked=True)
            if done:
                item = {
                    **done,
                    "checked": False,
                    "checked_at": None,
                    "checked_by": None,
                    "quantity": entry.quantity or done["quantity"],
                }
                touched.append(self._upsert("shopping_items", item["id"], item))
                self._learn(item["name"], item["category"])
                continue
            if len(self.shopping) >= MAX_SHOPPING_ITEMS:
                raise PlannerError("too_many", "Die Einkaufsliste ist voll")
            category = entry.category if entry.category in CATEGORIES else guess_category(name, self.suggestions)
            item = {
                "id": _new_id(),
                "name": name,
                "quantity": entry.quantity or None,
                "category": category,
                "checked": False,
                "checked_at": None,
                "checked_by": None,
                "added_by": by,
                "created_at": _now(),
            }
            touched.append(self._upsert("shopping_items", item["id"], item))
            self._learn(name, category)
        return touched

    @callback
    def async_add_shopping_text(self, text: str, by: str | None = None) -> list[dict[str, Any]]:
        """Typed or spoken input like '2 l Milch'."""
        name, quantity = parse_shopping_input(text)
        return self.async_add_shopping([ShoppingEntry(name, quantity)], "replace", by)

    @callback
    def async_update_shopping(self, item_id: str, fields: dict[str, Any]) -> dict[str, Any]:
        item = dict(self._shopping_item(item_id))
        if "name" in fields:
            name = capitalize(fields["name"])
            if not name:
                raise PlannerError("invalid", "Der Name fehlt")
            item["name"] = name
        if "quantity" in fields:
            item["quantity"] = (fields["quantity"] or "").strip() or None
        category_changed = "category" in fields and fields["category"] != item["category"]
        if "category" in fields:
            item["category"] = fields["category"]
        item = self._upsert("shopping_items", item_id, item)
        if category_changed:
            # Corrected category: remember it without counting it as a purchase
            self._learn(item["name"], item["category"], count=False)
        return item

    @callback
    def async_set_checked(self, item_id: str, checked: bool, by: str | None = None) -> dict[str, Any]:
        item = self._shopping_item(item_id)
        if item["checked"] == checked:
            return item
        return self._upsert(
            "shopping_items",
            item_id,
            {
                **item,
                "checked": checked,
                "checked_at": _now() if checked else None,
                "checked_by": self.known_member(by) if checked else None,
            },
        )

    @callback
    def async_delete_shopping(self, item_ids: list[str]) -> None:
        for item_id in item_ids:
            self._delete("shopping_items", item_id)

    @callback
    def async_clear_checked(self) -> None:
        self.async_delete_shopping([i["id"] for i in self.shopping.values() if i["checked"]])

    @callback
    def async_forget_suggestion(self, key: str) -> None:
        self._delete("shopping_suggestions", key)

    # ─── Own events ────────────────────────────────────────────────────────

    @property
    def events(self) -> dict[str, dict[str, Any]]:
        return self.data["events"]

    def _event(self, event_id: str) -> dict[str, Any]:
        event = self.events.get(event_id)
        if event is None:
            raise PlannerError("not_found", "Termin nicht gefunden")
        return event

    def _check_event(self, event: dict[str, Any]) -> dict[str, Any]:
        """Normalises and checks start, end and members of an event."""
        tz = dt_util.get_default_time_zone()
        start = parse_moment(event["start"], tz)
        end = parse_moment(event["end"], tz)
        if type(start) is not type(end):
            raise PlannerError("invalid", "Beginn und Ende passen nicht zusammen")
        if end < start:
            raise PlannerError("invalid", "Das Ende liegt vor dem Beginn")
        if event.get("until") and event["until"] < str(start)[:10]:
            raise PlannerError("invalid", "Die Wiederholung endet vor dem ersten Termin")
        return {
            **event,
            "start": start.isoformat(),
            "end": end.isoformat(),
            "member_ids": [m for m in event.get("member_ids", []) if m in self.members],
            "until": event.get("until") if event.get("repeat", "none") != "none" else None,
        }

    @callback
    def async_save_event(self, fields: dict[str, Any]) -> dict[str, Any]:
        """Creates an event or changes a whole series."""
        old = self.events.get(fields["id"]) if fields.get("id") else None
        if fields.get("id") and old is None:
            raise PlannerError("not_found", "Termin nicht gefunden")
        if old is None and len(self.events) >= MAX_EVENTS:
            raise PlannerError("too_many", "Zu viele Termine")
        event = self._check_event(
            {
                "id": old["id"] if old else _new_id(),
                "title": fields["title"].strip(),
                "start": fields["start"],
                "end": fields["end"],
                "repeat": fields.get("repeat", "none"),
                "until": fields.get("until"),
                # Removed occurrences stay removed as long as the rhythm is the same
                "exdates": old["exdates"] if old and old["start"] == fields["start"] and old["repeat"] == fields.get("repeat", "none") else [],
                "member_ids": fields.get("member_ids", []),
                "location": (fields.get("location") or "").strip() or None,
                "notes": (fields.get("notes") or "").strip() or None,
                "created_at": old["created_at"] if old else _now(),
            }
        )
        return self._upsert("events", event["id"], event)

    @callback
    def async_save_occurrence(
        self, event_id: str, occurrence: str, scope: str, fields: dict[str, Any]
    ) -> dict[str, Any]:
        """Changes one occurrence ("one") or this and all later ones ("future") of a series.

        Both split the series: the changed part becomes an event of its own.
        """
        series = self._event(event_id)
        tz = dt_util.get_default_time_zone()
        if scope == "one":
            self._upsert("events", event_id, {**series, "exdates": [*series["exdates"], occurrence]})
            return self.async_save_event({**fields, "repeat": "none", "until": None})
        # future: the old series ends the day before, the new one starts here
        if parse_moment(occurrence, tz) == parse_moment(series["start"], tz):
            return self.async_save_event({**fields, "id": event_id})
        self._upsert("events", event_id, {**series, "until": day_before(occurrence, tz)})
        return self.async_save_event(fields)

    @callback
    def async_delete_event(self, event_id: str, occurrence: str | None = None, scope: str = "all") -> None:
        series = self._event(event_id)
        tz = dt_util.get_default_time_zone()
        if scope == "all" or occurrence is None or series["repeat"] == "none":
            self._delete("events", event_id)
        elif scope == "one":
            self._upsert("events", event_id, {**series, "exdates": [*series["exdates"], occurrence]})
        elif parse_moment(occurrence, tz) == parse_moment(series["start"], tz):
            self._delete("events", event_id)
        else:
            self._upsert("events", event_id, {**series, "until": day_before(occurrence, tz)})
