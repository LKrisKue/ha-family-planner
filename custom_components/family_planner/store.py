"""Local data of the family planner: one JSON file in .storage, changes pushed to listeners.

Every change goes through this class. It validates nothing itself beyond the
business rules – the WebSocket schemas check shapes and limits – but it is the
only place that writes, so the panel, the todo entity and Assist behave alike.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import date, timedelta
from typing import TYPE_CHECKING, Any
from uuid import uuid4

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    CATEGORIES,
    DOMAIN,
    COMPLETIONS_KEEP_DAYS,
    MAX_BIRTHDAYS,
    MAX_CHORES,
    MAX_EVENTS,
    MAX_LUNCHBOX_ITEMS,
    MAX_LUNCHBOX_PLANS,
    MAX_REWARDS,
    MAX_RECIPES,
    MAX_SHOPPING_ITEMS,
    MAX_SUGGESTIONS,
    PLAN_KEEP_DAYS,
    SLOTS,
    STORAGE_VERSION,
)
from .logic.birthdays import clean_name, parse_birthday
from .logic.chores import assignee_for
from .logic.events import day_before, parse_moment
from .logic.quantity import merge_quantities, parse_shopping_input
from .logic.shopping import capitalize, guess_category, normalize, split_list

if TYPE_CHECKING:
    from .chore_sync import ChoreListSync
    from .reminders import Notifier
    from .sync import ShoppingSync

# Collections are dicts keyed by id (suggestions: by normalized name)
COLLECTIONS = (
    "members",
    "shopping_items",
    "shopping_suggestions",
    "events",
    "recipes",
    "meal_plan",
    "chores",
    "completions",
    "rewards",
    "lunchbox_plans",
    "lunchbox_items",
    "birthdays",
)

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
        self.entry_id = entry_id
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, f"{DOMAIN}.{entry_id}")
        self._listeners: set[Listener] = set()
        # calendars: Home Assistant calendars shown in the panel, each optionally belonging to a member
        # star_carry: stars of completions older than the kept history, per member
        self.family: dict[str, Any] = {
            "name": family_name,
            "calendars": [],
            "star_carry": {},
            "lunchbox_notes": "",
            # entity_id of the to-do list the shopping list is synced with (e.g. Bring!)
            "shopping_sync": None,
            # Lunch is eaten elsewhere (Kita, school) on these ISO weekdays – unless a holiday or a
            # closure day: an event whose title contains one of the words
            "lunch_away": {"weekdays": [], "closed_words": ["Kita geschlossen"]},
            # To-do lists (e.g. iOS reminders via CalDAV) shown on the start page: who sees which
            # (member_id None = everyone)
            "reminder_lists": [],
            # Each person's chores of the next days go into their to-do list: [{member_id, entity_id}]
            "chore_lists": [],
            # Weather entity for the start page; None = chosen by the panel (Open-Meteo first)
            "weather": None,
            # Where a person's push notifications go: member_id → notify services ("mobile_app_…");
            # a missing person = their phones, found through their Home Assistant account
            "notify": {},
            # Overview of the coming week, sent to the adults
            "weekly_preview": {"enabled": False, "weekday": 7, "time": "18:00"},
        }
        self.data: dict[str, dict[str, dict[str, Any]]] = {c: {} for c in COLLECTIONS}
        # The other to-do list (e.g. Bring!) as seen at the last sync – not sent to the panel
        self.sync_known: dict[str, dict[str, Any]] = {}
        self.sync: ShoppingSync | None = None
        self.chore_sync: ChoreListSync | None = None
        self.notifier: Notifier | None = None
        # Chores written into people's to-do lists: entity → occurrence key → uid and last seen status
        self.chore_sync_known: dict[str, dict[str, dict[str, Any]]] = {}

    # ─── Loading, saving, listening ────────────────────────────────────────

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if not stored:
            return
        self.family = {**self.family, **stored.get("family", {})}
        self.sync_known = dict(stored.get("sync_known", {}))
        self.chore_sync_known = dict(stored.get("chore_sync_known", {}))
        for collection in COLLECTIONS:
            self.data[collection] = dict(stored.get(collection, {}))
        # The meal plan only looks back a few weeks ("copy last week", "when did we last have it")
        self._tidy_shopping_names()
        self._tidy_birthday_names()
        oldest = (dt_util.now().date() - timedelta(days=PLAN_KEEP_DAYS)).isoformat()
        self.data["meal_plan"] = {k: e for k, e in self.data["meal_plan"].items() if e["date"] >= oldest}
        # Old completions only count as stars any more: fold them into the carry
        cutoff = (dt_util.now().date() - timedelta(days=COMPLETIONS_KEEP_DAYS)).isoformat()
        carry = dict(self.family.get("star_carry", {}))
        for key, c in list(self.data["completions"].items()):
            if c["due_date"] < cutoff:
                if c.get("completed_by"):
                    carry[c["completed_by"]] = carry.get(c["completed_by"], 0) + c.get("stars", 0)
                del self.data["completions"][key]
        self.family["star_carry"] = carry

    def _serialize(self) -> dict[str, Any]:
        return {"family": self.family, "sync_known": self.sync_known, "chore_sync_known": self.chore_sync_known, **self.data}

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
    def async_set_chore_lists(self, lists: list[dict[str, Any]]) -> None:
        by_member: dict[str, dict[str, Any]] = {}
        for entry in lists:
            if entry["member_id"] in self.members:
                by_member[entry["member_id"]] = {"member_id": entry["member_id"], "entity_id": entry["entity_id"]}
        self.family = {**self.family, "chore_lists": list(by_member.values())}
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_set_reminder_lists(self, lists: list[dict[str, Any]]) -> None:
        seen: dict[str, dict[str, Any]] = {}
        for entry in lists:
            seen[entry["entity_id"]] = {"entity_id": entry["entity_id"], "member_id": self.known_member(entry.get("member_id"))}
        self.family = {**self.family, "reminder_lists": list(seen.values())}
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_set_lunch_away(self, weekdays: list[int], closed_words: list[str]) -> None:
        words = [w.strip() for w in closed_words if w.strip()]
        self.family = {
            **self.family,
            "lunch_away": {"weekdays": sorted(set(weekdays)), "closed_words": list(dict.fromkeys(words))},
        }
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_set_notify(self, member_id: str, services: list[str] | None) -> None:
        if member_id not in self.members:
            raise PlannerError("not_found", "Profil nicht gefunden")
        notify = {k: v for k, v in (self.family.get("notify") or {}).items() if k in self.members and k != member_id}
        if services is not None:
            notify[member_id] = list(dict.fromkeys(services))
        self.family = {**self.family, "notify": notify}
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_set_weekly_preview(self, enabled: bool, weekday: int, time: str) -> None:
        self.family = {**self.family, "weekly_preview": {"enabled": enabled, "weekday": weekday, "time": time}}
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_set_weather(self, entity_id: str | None) -> None:
        self.family = {**self.family, "weather": entity_id}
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
        """Typed or spoken input like '2 l Milch' – or several at once: 'Butter, Käse, 2 l Milch'."""
        entries = [ShoppingEntry(*parse_shopping_input(part)) for part in split_list(text)]
        return self.async_add_shopping([e for e in entries if e.name], "replace", by)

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
    def async_add_shopping_entries(self, name: str, quantity: str | None) -> list[dict[str, Any]]:
        """An item from the synced list, taken as it is (no parsing of "2 l Milch")."""
        return self.async_add_shopping([ShoppingEntry(name, quantity)], "replace", None)

    @callback
    def async_link_shopping(self, item_id: str, remote_uid: str | None) -> None:
        item = self.shopping.get(item_id)
        if item is not None and item.get("remote_uid") != remote_uid:
            self._upsert("shopping_items", item_id, {**item, "remote_uid": remote_uid})

    @callback
    def async_set_shopping_sync(self, entity_id: str | None) -> None:
        self.family = {**self.family, "shopping_sync": entity_id}
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_save_later(self) -> None:
        self._store.async_delay_save(self._serialize, 1)

    def _tidy_birthday_names(self) -> None:
        """Before 0.8.1 names kept the salutation ("Frau Erika Muster"): drop it, merge what then matches."""
        kept: dict[str, dict[str, Any]] = {}
        for b in sorted(self.birthdays.values(), key=lambda x: x["created_at"]):
            name = clean_name(b["name"])
            key = normalize(name)
            same = kept.get(key)
            # The later entry wins, but a known year or profile is not lost
            kept[key] = {
                **b,
                "id": same["id"] if same else b["id"],
                "name": name,
                "year": b["year"] if b.get("year") is not None else (same or {}).get("year"),
                "member_id": b.get("member_id") or (same or {}).get("member_id"),
            }
        self.data["birthdays"] = {b["id"]: b for b in kept.values()}

    def _tidy_shopping_names(self) -> None:
        """Earlier versions kept "Butter," from "Butter, Käse": fold such suggestions into "Butter"."""
        tidy: dict[str, dict[str, Any]] = {}
        for old in sorted(self.suggestions.values(), key=lambda x: x["last_used"]):
            key = normalize(old["name"]) or normalize(old["key"])
            if not key:
                continue
            same = tidy.get(key)
            tidy[key] = {
                **old,
                "key": key,
                "name": capitalize(old["name"]),
                "use_count": old["use_count"] + (same["use_count"] if same else 0),
            }
        self.data["shopping_suggestions"] = tidy
        for item in self.shopping.values():
            item["name"] = capitalize(item["name"]) or item["name"]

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
            "responsible_id": self.known_member(event.get("responsible_id")),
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
                "responsible_id": fields.get("responsible_id"),
                "category": fields.get("category"),
                "remind": fields.get("remind"),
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

    # ─── Recipes ───────────────────────────────────────────────────────────

    @property
    def recipes(self) -> dict[str, dict[str, Any]]:
        return self.data["recipes"]

    @property
    def meal_plan(self) -> dict[str, dict[str, Any]]:
        return self.data["meal_plan"]

    def _recipe(self, recipe_id: str) -> dict[str, Any]:
        recipe = self.recipes.get(recipe_id)
        if recipe is None:
            raise PlannerError("not_found", "Rezept nicht gefunden")
        return recipe

    @callback
    def async_save_recipe(self, fields: dict[str, Any], by: str | None = None) -> dict[str, Any]:
        old = self.recipes.get(fields["id"]) if fields.get("id") else None
        if fields.get("id") and old is None:
            raise PlannerError("not_found", "Rezept nicht gefunden")
        if old is None and len(self.recipes) >= MAX_RECIPES:
            raise PlannerError("too_many", "Zu viele Rezepte")
        recipe = {
            "id": old["id"] if old else _new_id(),
            "title": fields["title"].strip(),
            "emoji": fields["emoji"],
            "servings": fields["servings"],
            "prep_minutes": fields.get("prep_minutes"),
            "ingredients": [
                {"amount": i.get("amount"), "unit": i.get("unit") or None, "name": i["name"].strip()}
                for i in fields.get("ingredients", [])
                if i["name"].strip()
            ],
            "instructions": (fields.get("instructions") or "").strip() or None,
            "source_url": (fields.get("source_url") or "").strip() or None,
            "is_favorite": old["is_favorite"] if old else False,
            "last_planned_on": old["last_planned_on"] if old else None,
            "created_by": old["created_by"] if old else self.known_member(by),
            "created_at": old["created_at"] if old else _now(),
        }
        recipe = self._upsert("recipes", recipe["id"], recipe)
        # Planned meals show the recipe's current title
        for entry in [e for e in self.meal_plan.values() if e["recipe_id"] == recipe["id"] and e["title"] != recipe["title"]]:
            self._upsert("meal_plan", entry["id"], {**entry, "title": recipe["title"]})
        return recipe

    @callback
    def async_delete_recipe(self, recipe_id: str) -> None:
        self._recipe(recipe_id)
        # The plan keeps the title, so past and future days stay readable
        for entry in [e for e in self.meal_plan.values() if e["recipe_id"] == recipe_id]:
            self._upsert("meal_plan", entry["id"], {**entry, "recipe_id": None})
        self._delete("recipes", recipe_id)

    @callback
    def async_set_favorite(self, recipe_id: str, favorite: bool) -> dict[str, Any]:
        recipe = self._recipe(recipe_id)
        return self._upsert("recipes", recipe_id, {**recipe, "is_favorite": favorite})

    # ─── Meal plan ─────────────────────────────────────────────────────────

    def _entry_at(self, day: str, slot: str) -> dict[str, Any] | None:
        return next((e for e in self.meal_plan.values() if e["date"] == day and e["slot"] == slot), None)

    @callback
    def _touch_recipe(self, recipe_id: str | None) -> None:
        """Remembers the latest day a recipe is planned for ("last time: 3 weeks ago")."""
        if not recipe_id or recipe_id not in self.recipes:
            return
        days = [e["date"] for e in self.meal_plan.values() if e["recipe_id"] == recipe_id]
        recipe = self.recipes[recipe_id]
        latest = max(days) if days else None
        if latest != recipe["last_planned_on"]:
            self._upsert("recipes", recipe_id, {**recipe, "last_planned_on": latest})

    @callback
    def async_set_plan_entry(
        self, day: str, slot: str, recipe_id: str | None, title: str | None, servings: int | None, by: str | None = None
    ) -> dict[str, Any]:
        """One meal per day and slot: replaces what was there."""
        date.fromisoformat(day)
        if slot not in SLOTS:
            raise PlannerError("invalid", "Unbekannte Mahlzeit")
        recipe = self._recipe(recipe_id) if recipe_id else None
        name = recipe["title"] if recipe else (title or "").strip()
        if not name:
            raise PlannerError("invalid", "Was gibt es?")
        old = self._entry_at(day, slot)
        entry = {
            "id": old["id"] if old else _new_id(),
            "date": day,
            "slot": slot,
            "recipe_id": recipe["id"] if recipe else None,
            "title": name,
            "servings": servings if recipe else None,
            "created_by": old["created_by"] if old else self.known_member(by),
            "created_at": old["created_at"] if old else _now(),
        }
        entry = self._upsert("meal_plan", entry["id"], entry)
        self._touch_recipe(entry["recipe_id"])
        if old and old["recipe_id"] != entry["recipe_id"]:
            self._touch_recipe(old["recipe_id"])
        return entry

    @callback
    def async_remove_plan_entry(self, entry_id: str) -> None:
        entry = self.meal_plan.get(entry_id)
        if entry is None:
            return
        self._delete("meal_plan", entry_id)
        self._touch_recipe(entry["recipe_id"])

    @callback
    def async_copy_week(self, from_monday: str, to_monday: str, by: str | None = None) -> int:
        """Copies a week's meals to another week – only into empty slots, and not into the past."""
        start = date.fromisoformat(from_monday)
        shift = date.fromisoformat(to_monday) - start
        today = dt_util.now().date().isoformat()
        copied = 0
        for entry in [e for e in list(self.meal_plan.values()) if start.isoformat() <= e["date"] < (start + timedelta(days=7)).isoformat()]:
            target = (date.fromisoformat(entry["date"]) + shift).isoformat()
            if target < today or self._entry_at(target, entry["slot"]):
                continue
            recipe_id = entry["recipe_id"] if entry["recipe_id"] in self.recipes else None
            self.async_set_plan_entry(target, entry["slot"], recipe_id, entry["title"], entry["servings"], by)
            copied += 1
        return copied

    # ─── Chores ────────────────────────────────────────────────────────────

    @property
    def chores(self) -> dict[str, dict[str, Any]]:
        return self.data["chores"]

    @property
    def completions(self) -> dict[str, dict[str, Any]]:
        return self.data["completions"]

    @property
    def rewards(self) -> dict[str, dict[str, Any]]:
        return self.data["rewards"]

    def _chore(self, chore_id: str) -> dict[str, Any]:
        chore = self.chores.get(chore_id)
        if chore is None:
            raise PlannerError("not_found", "Aufgabe nicht gefunden")
        return chore

    @callback
    def async_save_chore(self, fields: dict[str, Any], by: str | None = None) -> dict[str, Any]:
        old = self.chores.get(fields["id"]) if fields.get("id") else None
        if fields.get("id") and old is None:
            raise PlannerError("not_found", "Aufgabe nicht gefunden")
        if old is None and len(self.chores) >= MAX_CHORES:
            raise PlannerError("too_many", "Zu viele Aufgaben")
        date.fromisoformat(fields["start_date"])
        repeat = fields["repeat"]
        weekdays = sorted(set(fields.get("weekdays", []))) if repeat == "weekly" else []
        if repeat == "weekly" and not weekdays:
            raise PlannerError("invalid", "Mindestens ein Wochentag")
        rotation = [m for m in dict.fromkeys(fields.get("rotation", [])) if m in self.members]
        if fields.get("rotation") and len(rotation) < 2:
            raise PlannerError("invalid", "Eine Reihum-Aufgabe braucht mindestens zwei Personen")
        chore = {
            "id": old["id"] if old else _new_id(),
            "title": fields["title"].strip(),
            "emoji": fields["emoji"],
            "repeat": repeat,
            "weekdays": weekdays,
            "start_date": fields["start_date"],
            "time_of_day": fields.get("time_of_day"),
            "assignee_id": None if rotation else self.known_member(fields.get("assignee_id")),
            "rotation": rotation,
            "stars": fields["stars"],
            # One-day moves stay when the chore is edited
            "moved": (old or {}).get("moved", {}),
            "created_by": old["created_by"] if old else self.known_member(by),
            "created_at": old["created_at"] if old else _now(),
        }
        return self._upsert("chores", chore["id"], chore)

    @callback
    def async_move_chore(self, chore_id: str, due_date: str, member_id: str | None, always: bool) -> dict[str, Any]:
        """Someone else does it: just this day, or from now on (not for chores that take turns)."""
        chore = self._chore(chore_id)
        date.fromisoformat(due_date)
        member_id = self.known_member(member_id)
        if always:
            if chore["rotation"]:
                raise PlannerError("invalid", "Eine Aufgabe, die reihum geht, lässt sich nur für einen Tag verschieben")
            moved = {d: m for d, m in chore.get("moved", {}).items() if d != due_date}
            return self._upsert("chores", chore_id, {**chore, "assignee_id": member_id, "moved": moved})
        today = dt_util.now().date().isoformat()
        # Old moves are history: only today and later are kept
        moved = {d: m for d, m in chore.get("moved", {}).items() if d >= today}
        moved[due_date] = member_id or ""
        return self._upsert("chores", chore_id, {**chore, "moved": moved})

    @callback
    def async_delete_chore(self, chore_id: str) -> None:
        """Earned stars stay: the completions keep their stars, only the chore goes."""
        self._chore(chore_id)
        self._delete("chores", chore_id)

    @callback
    def async_set_done(self, chore_id: str, due_date: str, done: bool, by: str | None = None) -> dict[str, Any] | None:
        chore = self._chore(chore_id)
        date.fromisoformat(due_date)
        key = f"{chore_id}|{due_date}"
        if not done:
            self._delete("completions", key)
            return None
        if key in self.completions:
            return self.completions[key]
        # Whose turn it was gets the stars; for "anyone" chores, whoever ticks it off
        assignee = assignee_for(chore, due_date, set(self.members))
        completion = {
            "key": key,
            "chore_id": chore_id,
            "due_date": due_date,
            "completed_by": assignee or self.known_member(by),
            "completed_at": _now(),
            # A completion keeps what it was worth back then
            "stars": chore["stars"],
        }
        return self._upsert("completions", key, completion)

    def balance(self, member_id: str) -> int:
        """Stars saved up: earned minus redeemed rewards."""
        earned = self.family.get("star_carry", {}).get(member_id, 0) + sum(
            c["stars"] for c in self.completions.values() if c.get("completed_by") == member_id
        )
        spent = sum(r["cost"] for r in self.rewards.values() if r["member_id"] == member_id and r.get("redeemed_at"))
        return earned - spent

    def _reward(self, reward_id: str) -> dict[str, Any]:
        reward = self.rewards.get(reward_id)
        if reward is None:
            raise PlannerError("not_found", "Belohnung nicht gefunden")
        return reward

    @callback
    def async_save_reward(self, fields: dict[str, Any]) -> dict[str, Any]:
        old = self.rewards.get(fields["id"]) if fields.get("id") else None
        if fields.get("id") and old is None:
            raise PlannerError("not_found", "Belohnung nicht gefunden")
        if old and old.get("redeemed_at"):
            raise PlannerError("invalid", "Eingelöste Belohnungen bleiben, wie sie sind")
        if old is None and len(self.rewards) >= MAX_REWARDS:
            raise PlannerError("too_many", "Zu viele Belohnungen")
        if fields["member_id"] not in self.members:
            raise PlannerError("not_found", "Profil nicht gefunden")
        reward = {
            "id": old["id"] if old else _new_id(),
            "title": fields["title"].strip(),
            "emoji": fields["emoji"],
            "member_id": fields["member_id"],
            "cost": fields["cost"],
            "redeemed_at": None,
            "redeemed_by": None,
            "created_at": old["created_at"] if old else _now(),
        }
        return self._upsert("rewards", reward["id"], reward)

    @callback
    def async_delete_reward(self, reward_id: str) -> None:
        reward = self._reward(reward_id)
        if reward.get("redeemed_at"):
            raise PlannerError("invalid", "Eingelöste Belohnungen bleiben in der Liste")
        self._delete("rewards", reward_id)

    @callback
    def async_redeem_reward(self, reward_id: str, by: str | None = None) -> dict[str, Any]:
        reward = self._reward(reward_id)
        if reward.get("redeemed_at"):
            raise PlannerError("invalid", "Schon eingelöst")
        if self.balance(reward["member_id"]) < reward["cost"]:
            raise PlannerError("not_enough", "Noch nicht genug Sterne")
        return self._upsert(
            "rewards", reward_id, {**reward, "redeemed_at": _now(), "redeemed_by": self.known_member(by)}
        )

    # ─── Lunchboxes (Kita-Boxen) ───────────────────────────────────────────

    @callback
    def async_import_lunchboxes(self, plans: list[dict[str, Any]], notes: str) -> None:
        """Replaces all plans at once (an Excel import)."""
        items = [i for p in plans for i in p["items"]]
        if len(plans) > MAX_LUNCHBOX_PLANS or len(items) > MAX_LUNCHBOX_ITEMS:
            raise PlannerError("too_many", "Der Plan ist zu groß")
        for key in list(self.data["lunchbox_items"]):
            self._delete("lunchbox_items", key)
        for key in list(self.data["lunchbox_plans"]):
            self._delete("lunchbox_plans", key)
        for p in plans:
            plan_id = _new_id()
            self._upsert(
                "lunchbox_plans",
                plan_id,
                {
                    "id": plan_id,
                    "name": p["name"].strip(),
                    "from_month": p.get("from_month"),
                    "to_month": p.get("to_month"),
                    "cycle_weeks": p["cycle_weeks"],
                    "cycle_start": p["cycle_start"],
                    "notes": (p.get("notes") or "").strip() or None,
                    "created_at": _now(),
                },
            )
            for i in p["items"]:
                item_id = _new_id()
                self._upsert(
                    "lunchbox_items",
                    item_id,
                    {
                        "id": item_id,
                        "plan_id": plan_id,
                        "week": i["week"],
                        "weekday": i["weekday"],
                        "box": i["box"].strip(),
                        "box_order": i["box_order"],
                        "member_id": self.known_member(i.get("member_id")),
                        "items": [x.strip() for x in i["items"] if x.strip()],
                    },
                )
        self.family = {**self.family, "lunchbox_notes": notes.strip()}
        self._changed({"collection": "family", "op": "replace", "item": self.family})

    @callback
    def async_save_lunchbox_cell(self, fields: dict[str, Any]) -> dict[str, Any] | None:
        """What goes into one box for one child on one day of the rhythm; no lines = empty."""
        items = [x.strip() for x in fields["items"] if x.strip()]
        old = self.data["lunchbox_items"].get(fields["id"]) if fields.get("id") else None
        if fields.get("id") and old is None:
            raise PlannerError("not_found", "Feld nicht gefunden")
        if old:
            if not items:
                self._delete("lunchbox_items", old["id"])
                return None
            return self._upsert("lunchbox_items", old["id"], {**old, "items": items})
        if fields["plan_id"] not in self.data["lunchbox_plans"]:
            raise PlannerError("not_found", "Plan nicht gefunden")
        if not items:
            return None
        if len(self.data["lunchbox_items"]) >= MAX_LUNCHBOX_ITEMS:
            raise PlannerError("too_many", "Der Plan ist zu groß")
        item = {
            "id": _new_id(),
            "plan_id": fields["plan_id"],
            "week": fields["week"],
            "weekday": fields["weekday"],
            "box": fields["box"].strip(),
            "box_order": fields["box_order"],
            "member_id": self.known_member(fields.get("member_id")),
            "items": items,
        }
        return self._upsert("lunchbox_items", item["id"], item)

    @callback
    def async_set_lunchbox_cycle(self, cycle_start: str) -> None:
        """"This week is week N": the rhythm of all plans moves together."""
        date.fromisoformat(cycle_start)
        for plan in list(self.data["lunchbox_plans"].values()):
            self._upsert("lunchbox_plans", plan["id"], {**plan, "cycle_start": cycle_start})

    # ─── Birthdays ───────────────────────────────────────────────────────────

    @property
    def birthdays(self) -> dict[str, dict[str, Any]]:
        return self.data["birthdays"]

    @callback
    def async_save_birthday(self, fields: dict[str, Any], *, by_name: bool = False) -> dict[str, Any]:
        """Saves a birthday; with by_name an existing entry of the same name is updated (imports)."""
        name = clean_name(fields["name"])
        try:
            year, month, day = parse_birthday(fields["date"])
        except ValueError as err:
            raise PlannerError("invalid", "Kein gültiges Datum") from err
        old = self.birthdays.get(fields["id"]) if fields.get("id") else None
        if fields.get("id") and old is None:
            raise PlannerError("not_found", "Geburtstag nicht gefunden")
        if old is None and by_name:
            old = next((b for b in self.birthdays.values() if normalize(b["name"]) == normalize(name)), None)
        if old is None and len(self.birthdays) >= MAX_BIRTHDAYS:
            raise PlannerError("too_many", "Zu viele Geburtstage")
        member_id = fields["member_id"] if "member_id" in fields else (old or {}).get("member_id")
        nickname = " ".join((fields.get("nickname") or "").split())
        if not nickname and (by_name or "nickname" not in fields):
            # An import without a nickname keeps the one typed in the planner
            nickname = (old or {}).get("nickname") or ""
        birthday = {
            "id": old["id"] if old else _new_id(),
            "name": name,
            "nickname": nickname or None,
            "year": year,
            "month": month,
            "day": day,
            "member_id": self.known_member(member_id),
            "created_at": old["created_at"] if old else _now(),
        }
        return self._upsert("birthdays", birthday["id"], birthday)

    @callback
    def async_delete_birthday(self, birthday_id: str) -> None:
        if birthday_id not in self.birthdays:
            raise PlannerError("not_found", "Geburtstag nicht gefunden")
        self._delete("birthdays", birthday_id)

    def birthday_by_name(self, name: str) -> dict[str, Any] | None:
        key = normalize(name)
        return next((b for b in self.birthdays.values() if normalize(b["name"]) == key), None)
