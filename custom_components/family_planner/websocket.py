"""WebSocket interface of the panel.

Who may do what:
- Everyone logged in to Home Assistant (also the wall tablet's user) may use the
  shopping list.
- Managing the family needs an adult profile linked to the Home Assistant user,
  or a Home Assistant administrator. A linked adult may always edit their own
  name, animal and colour.
- As long as there is no adult yet, the first user may create their own profile.
"""

from __future__ import annotations

import inspect
from collections.abc import Awaitable, Callable
from functools import wraps
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er

from .const import (
    WEEKDAYS,
    EVENT_CATEGORIES,
    REMIND_MINUTES,
    CATEGORIES,
    COLORS,
    DOMAIN,
    MAX_CALENDARS,
    MAX_INGREDIENTS,
    MAX_LOCATION,
    MAX_MEMBER_NAME,
    MAX_NAME,
    MAX_NOTES,
    MAX_QUANTITY,
    MAX_TITLE,
    ROLES,
    SLOTS,
)
from .net import FetchError, fetch_public_text
from .reminders import auto_services, phone_services
from .logic.recipe_parser import parse_recipe_html
from .logic.chores import REPEATS as CHORE_REPEATS
from .logic.chores import TIMES_OF_DAY
from .logic.events import REPEATS
from .store import PlannerError, PlannerStore, ShoppingEntry

type Handler = Callable[[HomeAssistant, websocket_api.ActiveConnection, dict[str, Any], PlannerStore], Any]

# ─── Shared schema parts ───────────────────────────────────────────────────

ID = vol.All(str, vol.Length(min=1, max=64))
OPTIONAL_ID = vol.Any(None, ID)


def text(max_len: int, min_len: int = 0) -> vol.All:
    return vol.All(str, vol.Strip, vol.Length(min=min_len, max=max_len))


SHOPPING_ENTRY = vol.Schema(
    {
        vol.Required("name"): text(MAX_NAME, 1),
        vol.Optional("quantity"): vol.Any(None, text(MAX_QUANTITY)),
        vol.Optional("category"): vol.Any(None, vol.In(CATEGORIES)),
    }
)


# ─── Helpers ───────────────────────────────────────────────────────────────


def get_store(hass: HomeAssistant) -> PlannerStore | None:
    for entry in hass.config_entries.async_entries(DOMAIN):
        if getattr(entry, "runtime_data", None) is not None:
            return entry.runtime_data
    return None


def can_manage(connection: websocket_api.ActiveConnection, store: PlannerStore) -> bool:
    user = connection.user
    if user.is_admin:
        return True
    member = store.member_for_user(user.id)
    return member is not None and member["role"] == "adult"


def with_store(handler: Handler) -> Callable[..., Awaitable[None]]:
    """Finds the store, runs the handler and turns rule violations into error replies.

    Use below @websocket_api.async_response; the handler may be sync or async.
    """

    @wraps(handler)
    async def wrapper(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        store = get_store(hass)
        if store is None:
            connection.send_error(msg["id"], "not_loaded", "Der Familienplaner ist nicht geladen")
            return
        try:
            result = handler(hass, connection, msg, store)
            if inspect.isawaitable(result):
                result = await result
        except PlannerError as err:
            connection.send_error(msg["id"], err.code, str(err))
            return
        connection.send_result(msg["id"], result)

    return wrapper


def manager_only(handler: Handler) -> Handler:
    @wraps(handler)
    def wrapper(hass, connection, msg, store):  # noqa: ANN001, ANN202
        if not can_manage(connection, store):
            raise PlannerError("unauthorized", "Das dürfen nur Erwachsene")
        return handler(hass, connection, msg, store)

    return wrapper


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    for command in (
        ws_subscribe,
        ws_users,
        ws_family_save,
        ws_member_save,
        ws_member_delete,
        ws_shopping_add,
        ws_shopping_update,
        ws_shopping_check,
        ws_shopping_delete,
        ws_shopping_clear_checked,
        ws_shopping_forget,
        ws_calendar_settings,
        ws_event_save,
        ws_event_delete,
        ws_recipe_save,
        ws_recipe_delete,
        ws_recipe_favorite,
        ws_recipe_import,
        ws_plan_set,
        ws_plan_remove,
        ws_plan_copy_week,
        ws_lunch_away,
        ws_weather,
        ws_notify_targets,
        ws_notify_set,
        ws_notify_test,
        ws_preview_set,
        ws_preview_send,
        ws_reminder_lists,
        ws_chore_lists,
        ws_birthday_save,
        ws_birthday_delete,
        ws_sync_targets,
        ws_sync_set,
        ws_chore_save,
        ws_chore_delete,
        ws_chore_move,
        ws_chore_done,
        ws_reward_save,
        ws_reward_delete,
        ws_reward_redeem,
        ws_lunchbox_import,
        ws_lunchbox_cell,
        ws_lunchbox_cycle,
    ):
        websocket_api.async_register_command(hass, command)


# ─── Subscription ──────────────────────────────────────────────────────────


def _own_calendar(hass: HomeAssistant) -> str | None:
    """Entity id of the planner's own calendar (the user may have renamed it)."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        entity_id = er.async_get(hass).async_get_entity_id("calendar", DOMAIN, f"{entry.entry_id}_calendar")
        if entity_id:
            return entity_id
    return None


def _session(connection: websocket_api.ActiveConnection, store: PlannerStore) -> dict[str, Any]:
    """What the panel needs to know about the person looking at it."""
    member = store.member_for_user(connection.user.id)
    return {
        "user_id": connection.user.id,
        "user_name": connection.user.name,
        "is_admin": connection.user.is_admin,
        "member_id": member["id"] if member else None,
        "can_manage": can_manage(connection, store),
    }


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Sends everything once, then every change as it happens."""
    store = get_store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Der Familienplaner ist nicht geladen")
        return

    @callback
    def forward(change: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], {"type": "change", **change}))
        # Rights depend on the members: tell the panel when they might have changed
        if change["collection"] == "members":
            connection.send_message(
                websocket_api.event_message(msg["id"], {"type": "session", "session": _session(connection, store)})
            )

    connection.subscriptions[msg["id"]] = store.async_listen(forward)
    connection.send_result(msg["id"])
    connection.send_message(
        websocket_api.event_message(
            msg["id"],
            {
                "type": "snapshot",
                "data": {**store.snapshot(), "own_calendar": _own_calendar(hass)},
                "session": _session(connection, store),
            },
        )
    )


# ─── Family ────────────────────────────────────────────────────────────────


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/users"})
@websocket_api.async_response
@with_store
@manager_only
async def ws_users(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Home Assistant users that a profile can be linked to."""
    users = await hass.auth.async_get_users()
    return [
        {"id": u.id, "name": u.name}
        for u in users
        if u.is_active and not u.system_generated and u.name
    ]


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/family/save", vol.Required("name"): text(MAX_MEMBER_NAME, 1)}
)
@websocket_api.async_response
@with_store
@manager_only
def ws_family_save(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_set_family(msg["name"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/member/save",
        vol.Optional("member_id"): ID,
        vol.Required("name"): text(MAX_MEMBER_NAME, 1),
        vol.Required("avatar"): text(16, 1),
        vol.Required("color"): vol.In(COLORS),
        vol.Required("role"): vol.In(ROLES),
        vol.Optional("user_id"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
async def ws_member_save(hass, connection, msg, store):  # noqa: ANN001, ANN201
    # "id" is the message id of the WebSocket protocol, the profile comes as member_id
    fields = {k: v for k, v in msg.items() if k not in ("type", "id", "member_id")}
    if msg.get("member_id"):
        fields["id"] = msg["member_id"]
    user_id = connection.user.id
    own = store.member_for_user(user_id)

    if not store.has_adult():
        # First start: whoever opens the panel first creates their own adult profile
        if fields.get("id"):
            raise PlannerError("not_found", "Profil nicht gefunden")
        fields.update(role="adult", user_id=user_id)
    elif not can_manage(connection, store):
        # Own profile: only name, animal and colour
        if not own or fields.get("id") != own["id"]:
            raise PlannerError("unauthorized", "Das dürfen nur Erwachsene")
        fields.update(role=own["role"], user_id=own["user_id"])
    elif fields.get("user_id") and await hass.auth.async_get_user(fields["user_id"]) is None:
        raise PlannerError("not_found", "Benutzer nicht gefunden")
    return store.async_save_member(fields)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/member/delete", vol.Required("member_id"): ID})
@websocket_api.async_response
@with_store
@manager_only
def ws_member_delete(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_delete_member(msg["member_id"])


# ─── Shopping ──────────────────────────────────────────────────────────────


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/shopping/add",
        # Room for a few things at once: "Butter, Käse, 2 l Milch"
        vol.Exclusive("text", "input"): text(500, 1),
        vol.Exclusive("entries", "input"): vol.All([SHOPPING_ENTRY], vol.Length(min=1, max=100)),
        vol.Optional("mode", default="replace"): vol.In(("replace", "merge")),
        vol.Optional("by"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
def ws_shopping_add(hass, connection, msg, store):  # noqa: ANN001, ANN201
    if "text" in msg:
        items = store.async_add_shopping_text(msg["text"], msg.get("by"))
    elif "entries" in msg:
        entries = [ShoppingEntry(e["name"], e.get("quantity"), e.get("category")) for e in msg["entries"]]
        items = store.async_add_shopping(entries, msg["mode"], msg.get("by"))
    else:
        raise PlannerError("invalid", "Nichts zum Hinzufügen")
    return [i["id"] for i in items]


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/shopping/update",
        vol.Required("item_id"): ID,
        vol.Optional("name"): text(MAX_NAME, 1),
        vol.Optional("quantity"): vol.Any(None, text(MAX_QUANTITY)),
        vol.Optional("category"): vol.In(CATEGORIES),
    }
)
@websocket_api.async_response
@with_store
def ws_shopping_update(hass, connection, msg, store):  # noqa: ANN001, ANN201
    fields = {k: msg[k] for k in ("name", "quantity", "category") if k in msg}
    store.async_update_shopping(msg["item_id"], fields)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/shopping/check",
        vol.Required("item_id"): ID,
        vol.Required("checked"): bool,
        vol.Optional("by"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
def ws_shopping_check(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_set_checked(msg["item_id"], msg["checked"], msg.get("by"))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/shopping/delete",
        vol.Required("item_ids"): vol.All([ID], vol.Length(min=1, max=500)),
    }
)
@websocket_api.async_response
@with_store
def ws_shopping_delete(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_delete_shopping(msg["item_ids"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/shopping/clear_checked"})
@websocket_api.async_response
@with_store
def ws_shopping_clear_checked(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_clear_checked()


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/shopping/forget_suggestion", vol.Required("key"): text(MAX_NAME, 1)}
)
@websocket_api.async_response
@with_store
def ws_shopping_forget(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_forget_suggestion(msg["key"])


# ─── Calendar ──────────────────────────────────────────────────────────────

DAY = vol.Match(r"^\d{4}-\d{2}-\d{2}$")
MOMENT = vol.All(str, vol.Length(min=10, max=40))

EVENT_FIELDS = {
    vol.Required("title"): text(MAX_TITLE, 1),
    vol.Required("start"): MOMENT,
    vol.Required("end"): MOMENT,
    vol.Optional("repeat", default="none"): vol.In(REPEATS),
    vol.Optional("until"): vol.Any(None, DAY),
    vol.Optional("member_ids", default=[]): vol.All([ID], vol.Length(max=20)),
    vol.Optional("location"): vol.Any(None, text(MAX_LOCATION)),
    vol.Optional("notes"): vol.Any(None, text(MAX_NOTES)),
    # Who brings or picks up – answers "who takes care of it?"
    vol.Optional("responsible_id"): vol.Any(None, ID),
    vol.Optional("category"): vol.Any(None, vol.In(EVENT_CATEGORIES)),
    # Push reminder this many minutes before, to everyone involved
    vol.Optional("remind"): vol.Any(None, vol.In(REMIND_MINUTES)),
}


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/calendar/settings",
        vol.Required("calendars"): vol.All(
            [
                {
                    vol.Required("entity_id"): vol.All(str, vol.Match(r"^calendar\.[a-z0-9_]+$")),
                    vol.Optional("member_id"): OPTIONAL_ID,
                    vol.Optional("holidays", default=False): bool,
                }
            ],
            vol.Length(max=MAX_CALENDARS),
        ),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_calendar_settings(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Which Home Assistant calendars the panel shows, and whose they are."""
    seen: set[str] = set()
    calendars = []
    for c in msg["calendars"]:
        if c["entity_id"] not in seen:
            seen.add(c["entity_id"])
            calendars.append({"entity_id": c["entity_id"], "member_id": c.get("member_id"), "holidays": c["holidays"]})
    store.async_set_calendars(calendars)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/event/save",
        vol.Optional("event_id"): ID,
        # Change only one occurrence of a series, or it and all later ones
        vol.Optional("occurrence"): MOMENT,
        vol.Optional("scope", default="all"): vol.In(("one", "future", "all")),
        **EVENT_FIELDS,
    }
)
@websocket_api.async_response
@with_store
def ws_event_save(hass, connection, msg, store):  # noqa: ANN001, ANN201
    fields = {k: msg[k] for k in EVENT_FIELDS_KEYS if k in msg}
    if msg.get("event_id") and msg.get("occurrence") and msg["scope"] != "all":
        return store.async_save_occurrence(msg["event_id"], msg["occurrence"], msg["scope"], fields)
    if msg.get("event_id"):
        fields["id"] = msg["event_id"]
    return store.async_save_event(fields)


EVENT_FIELDS_KEYS = ("title", "start", "end", "repeat", "until", "member_ids", "location", "notes", "responsible_id", "category", "remind")


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/event/delete",
        vol.Required("event_id"): ID,
        vol.Optional("occurrence"): MOMENT,
        vol.Optional("scope", default="all"): vol.In(("one", "future", "all")),
    }
)
@websocket_api.async_response
@with_store
def ws_event_delete(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_delete_event(msg["event_id"], msg.get("occurrence"), msg["scope"])


# ─── Recipes and meal plan ─────────────────────────────────────────────────

INGREDIENT = vol.Schema(
    {
        vol.Optional("amount"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0, min_included=False, max=100000))),
        vol.Optional("unit"): vol.Any(None, text(20)),
        vol.Required("name"): text(80, 1),
    }
)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/recipe/save",
        vol.Optional("recipe_id"): ID,
        vol.Required("title"): text(100, 1),
        vol.Required("emoji"): text(16, 1),
        vol.Required("servings"): vol.All(int, vol.Range(min=1, max=50)),
        vol.Optional("prep_minutes"): vol.Any(None, vol.All(int, vol.Range(min=1, max=1440))),
        vol.Optional("ingredients", default=[]): vol.All([INGREDIENT], vol.Length(max=MAX_INGREDIENTS)),
        vol.Optional("instructions"): vol.Any(None, vol.All(str, vol.Length(max=10000))),
        vol.Optional("source_url"): vol.Any(None, vol.All(str, vol.Length(max=500), vol.Match(r"^(https?://.*)?$"))),
        vol.Optional("by"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
def ws_recipe_save(hass, connection, msg, store):  # noqa: ANN001, ANN201
    fields = {k: msg[k] for k in ("title", "emoji", "servings", "prep_minutes", "ingredients", "instructions", "source_url") if k in msg}
    if msg.get("recipe_id"):
        fields["id"] = msg["recipe_id"]
    return store.async_save_recipe(fields, msg.get("by"))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/recipe/delete", vol.Required("recipe_id"): ID})
@websocket_api.async_response
@with_store
def ws_recipe_delete(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_delete_recipe(msg["recipe_id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/recipe/favorite", vol.Required("recipe_id"): ID, vol.Required("favorite"): bool}
)
@websocket_api.async_response
@with_store
def ws_recipe_favorite(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_set_favorite(msg["recipe_id"], msg["favorite"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/recipe/import", vol.Required("url"): vol.All(str, vol.Strip, vol.Length(min=8, max=500))}
)
@websocket_api.async_response
@with_store
async def ws_recipe_import(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Reads a recipe from a public web page; nothing is saved – the panel fills its editor."""
    try:
        url, page = await fetch_public_text(hass, msg["url"])
    except FetchError as err:
        raise PlannerError(err.code, "Die Seite konnte nicht geladen werden") from err
    recipe = parse_recipe_html(page, url)
    if not recipe or not recipe["title"]:
        raise PlannerError("no_recipe", "Auf dieser Seite wurde kein Rezept gefunden")
    return recipe


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/plan/set",
        vol.Required("date"): DAY,
        vol.Required("slot"): vol.In(SLOTS),
        vol.Optional("recipe_id"): OPTIONAL_ID,
        vol.Optional("title"): vol.Any(None, text(100)),
        vol.Optional("servings"): vol.Any(None, vol.All(int, vol.Range(min=1, max=50))),
        vol.Optional("by"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
def ws_plan_set(hass, connection, msg, store):  # noqa: ANN001, ANN201
    return store.async_set_plan_entry(
        msg["date"], msg["slot"], msg.get("recipe_id"), msg.get("title"), msg.get("servings"), msg.get("by")
    )


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/plan/remove", vol.Required("entry_id"): ID})
@websocket_api.async_response
@with_store
def ws_plan_remove(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_remove_plan_entry(msg["entry_id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/plan/copy_week",
        vol.Required("from_monday"): DAY,
        vol.Required("to_monday"): DAY,
        vol.Optional("by"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
def ws_plan_copy_week(hass, connection, msg, store):  # noqa: ANN001, ANN201
    return {"copied": store.async_copy_week(msg["from_monday"], msg["to_monday"], msg.get("by"))}


# ─── Chores and rewards ────────────────────────────────────────────────────


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/chore/save",
        vol.Optional("chore_id"): ID,
        vol.Required("title"): text(80, 1),
        vol.Required("emoji"): text(16, 1),
        vol.Required("repeat"): vol.In(CHORE_REPEATS),
        vol.Optional("weekdays", default=[]): vol.All([vol.All(int, vol.Range(min=1, max=7))], vol.Length(max=7)),
        vol.Required("start_date"): DAY,
        vol.Optional("time_of_day"): vol.Any(None, vol.In(TIMES_OF_DAY)),
        vol.Optional("assignee_id"): OPTIONAL_ID,
        vol.Optional("rotation", default=[]): vol.All([ID], vol.Length(max=20)),
        vol.Required("stars"): vol.All(int, vol.Range(min=1, max=5)),
        vol.Optional("by"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_chore_save(hass, connection, msg, store):  # noqa: ANN001, ANN201
    keys = ("title", "emoji", "repeat", "weekdays", "start_date", "time_of_day", "assignee_id", "rotation", "stars")
    fields = {k: msg[k] for k in keys if k in msg}
    if msg.get("chore_id"):
        fields["id"] = msg["chore_id"]
    return store.async_save_chore(fields, msg.get("by"))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/chore/delete", vol.Required("chore_id"): ID})
@websocket_api.async_response
@with_store
@manager_only
def ws_chore_delete(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_delete_chore(msg["chore_id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/chore/done",
        vol.Required("chore_id"): ID,
        vol.Required("due_date"): DAY,
        vol.Required("done"): bool,
        vol.Optional("by"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
def ws_chore_done(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Ticking off is for everyone – also children on the wall tablet."""
    return store.async_set_done(msg["chore_id"], msg["due_date"], msg["done"], msg.get("by"))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/reward/save",
        vol.Optional("reward_id"): ID,
        vol.Required("title"): text(80, 1),
        vol.Required("emoji"): text(16, 1),
        vol.Required("member_id"): ID,
        vol.Required("cost"): vol.All(int, vol.Range(min=1, max=1000)),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_reward_save(hass, connection, msg, store):  # noqa: ANN001, ANN201
    fields = {k: msg[k] for k in ("title", "emoji", "member_id", "cost")}
    if msg.get("reward_id"):
        fields["id"] = msg["reward_id"]
    return store.async_save_reward(fields)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/reward/delete", vol.Required("reward_id"): ID})
@websocket_api.async_response
@with_store
@manager_only
def ws_reward_delete(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_delete_reward(msg["reward_id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/reward/redeem", vol.Required("reward_id"): ID, vol.Optional("by"): OPTIONAL_ID}
)
@websocket_api.async_response
@with_store
@manager_only
def ws_reward_redeem(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Redeeming is for adults: the backend checks that enough stars are saved up."""
    return store.async_redeem_reward(msg["reward_id"], msg.get("by"))


# ─── Lunchboxes ────────────────────────────────────────────────────────────

LUNCHBOX_ITEM = vol.Schema(
    {
        vol.Required("week"): vol.All(int, vol.Range(min=1, max=8)),
        vol.Required("weekday"): vol.All(int, vol.Range(min=1, max=7)),
        vol.Required("box"): text(60, 1),
        vol.Required("box_order"): vol.All(int, vol.Range(min=0, max=50)),
        vol.Optional("member_id"): OPTIONAL_ID,
        vol.Required("items"): vol.All([text(120)], vol.Length(max=20)),
    }
)
MONTH = vol.Any(None, vol.All(int, vol.Range(min=1, max=12)))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/lunchbox/import",
        vol.Required("plans"): vol.All(
            [
                {
                    vol.Required("name"): text(80, 1),
                    vol.Optional("from_month"): MONTH,
                    vol.Optional("to_month"): MONTH,
                    vol.Required("cycle_weeks"): vol.All(int, vol.Range(min=1, max=8)),
                    vol.Required("cycle_start"): DAY,
                    vol.Optional("notes"): vol.Any(None, vol.All(str, vol.Length(max=10000))),
                    vol.Required("items"): vol.All([LUNCHBOX_ITEM], vol.Length(max=1000)),
                }
            ],
            vol.Length(min=1, max=10),
        ),
        vol.Optional("notes", default=""): vol.All(str, vol.Length(max=20000)),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_lunchbox_import(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_import_lunchboxes(msg["plans"], msg["notes"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/lunchbox/cell",
        vol.Optional("item_id"): ID,
        vol.Optional("plan_id"): ID,
        vol.Optional("week"): vol.All(int, vol.Range(min=1, max=8)),
        vol.Optional("weekday"): vol.All(int, vol.Range(min=1, max=7)),
        vol.Optional("box"): text(60, 1),
        vol.Optional("box_order"): vol.All(int, vol.Range(min=0, max=50)),
        vol.Optional("member_id"): OPTIONAL_ID,
        vol.Required("items"): vol.All([text(120)], vol.Length(max=20)),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_lunchbox_cell(hass, connection, msg, store):  # noqa: ANN001, ANN201
    if not msg.get("item_id") and not all(k in msg for k in ("plan_id", "week", "weekday", "box", "box_order")):
        raise PlannerError("invalid", "Unvollständiges Feld")
    fields = {k: msg[k] for k in ("plan_id", "week", "weekday", "box", "box_order", "member_id", "items") if k in msg}
    if msg.get("item_id"):
        fields["id"] = msg["item_id"]
    return store.async_save_lunchbox_cell(fields)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/lunchbox/cycle", vol.Required("cycle_start"): DAY})
@websocket_api.async_response
@with_store
@manager_only
def ws_lunchbox_cycle(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_set_lunchbox_cycle(msg["cycle_start"])


# ─── Syncing the shopping list (e.g. with Bring!) ──────────────────────────


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/shopping/sync_targets"})
@websocket_api.async_response
@with_store
@manager_only
def ws_sync_targets(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """To-do lists of other integrations that the shopping list can be synced with."""
    registry = er.async_get(hass)
    lists = []
    for state in hass.states.async_all("todo"):
        entry = registry.async_get(state.entity_id)
        if entry and entry.platform == DOMAIN:
            continue
        lists.append(
            {
                "entity_id": state.entity_id,
                "name": state.attributes.get("friendly_name") or state.entity_id,
                "integration": entry.platform if entry else None,
            }
        )
    lists.sort(key=lambda x: (x["integration"] != "bring", x["name"].lower()))
    return {"lists": lists, "current": store.family.get("shopping_sync"), "error": store.sync.last_error if store.sync else None}


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/shopping/sync", vol.Required("entity_id"): vol.Any(None, cv.entity_domain("todo"))}
)
@websocket_api.async_response
@with_store
@manager_only
async def ws_sync_set(hass, connection, msg, store):  # noqa: ANN001, ANN201
    entity_id = msg["entity_id"]
    if entity_id:
        entry = er.async_get(hass).async_get(entity_id)
        if hass.states.get(entity_id) is None or (entry and entry.platform == DOMAIN):
            raise PlannerError("not_found", "Diese Liste gibt es nicht")
    if store.sync is None:
        raise PlannerError("not_loaded", "Der Familienplaner ist nicht geladen")
    await store.sync.async_set_target(entity_id)
    return {"current": entity_id, "error": store.sync.last_error}


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/meals/lunch_away",
        vol.Required("weekdays"): vol.All([vol.All(int, vol.Range(min=1, max=7))], vol.Length(max=7)),
        vol.Required("closed_words"): vol.All([text(60)], vol.Length(max=10)),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_lunch_away(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Days with lunch in the Kita (or school), and how closure days are recognised in the calendar."""
    store.async_set_lunch_away(msg["weekdays"], msg["closed_words"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/weather",
        vol.Required("entity_id"): vol.Any(None, vol.All(str, vol.Match(r"^weather\.[a-z0-9_]+$"))),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_weather(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """The weather shown on the start page (None: the panel picks, Open-Meteo first)."""
    store.async_set_weather(msg["entity_id"])


# ─── Notifications ─────────────────────────────────────────────────────────


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/notify/targets"})
@websocket_api.async_response
@with_store
@manager_only
def ws_notify_targets(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """The Companion apps, and where each person's notifications go now (and would go automatically)."""
    phones = phone_services(hass)
    return {
        "devices": [{"service": p["service"], "name": p["name"], "os": p["os"]} for p in phones],
        "members": {
            member_id: {"auto": auto_services(phones, member.get("user_id")), "services": store.notifier.services_for(member_id, phones) if store.notifier else []}
            for member_id, member in store.members.items()
        },
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/notify/set",
        vol.Required("member_id"): ID,
        # None: automatically the person's phones
        vol.Required("services"): vol.Any(None, vol.All([vol.All(str, vol.Match(r"^[a-z0-9_]+$"))], vol.Length(max=10))),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_notify_set(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_set_notify(msg["member_id"], msg["services"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/notify/test", vol.Required("member_id"): ID})
@websocket_api.async_response
@with_store
@manager_only
async def ws_notify_test(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """A test notification to one person; the devices it went to"""
    member = store.members.get(msg["member_id"])
    if member is None or store.notifier is None:
        raise PlannerError("not_found", "Profil nicht gefunden")
    sent = await store.notifier.async_send([member["id"]], "👋 Test vom Familienplaner", f"Erinnerungen für {member['name']} kommen hier an.", "test")
    return {"services": sent}


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/preview/set",
        vol.Required("enabled"): bool,
        vol.Required("weekday"): vol.In(WEEKDAYS),
        vol.Required("time"): vol.Match(r"^([01]\d|2[0-3]):[0-5]\d$"),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_preview_set(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Overview of the coming week: on or off, which day and time"""
    store.async_set_weekly_preview(msg["enabled"], msg["weekday"], msg["time"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/preview/send"})
@websocket_api.async_response
@with_store
@manager_only
async def ws_preview_send(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Sends the overview now; its text and the devices it went to"""
    if store.notifier is None:
        raise PlannerError("not_ready", "Noch nicht bereit")
    title, message = await store.notifier.async_preview_text()
    sent = await store.notifier.async_send([m["id"] for m in store.members.values() if m.get("role") != "child"], title, message, "weekly-preview")
    return {"title": title, "message": message, "services": sent}


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/birthday/save",
        vol.Optional("birthday_id"): ID,
        vol.Required("name"): text(MAX_MEMBER_NAME * 2, 1),
        vol.Required("date"): text(12, 5),
        vol.Optional("nickname"): vol.Any(None, text(MAX_MEMBER_NAME * 2)),
        vol.Optional("member_id"): OPTIONAL_ID,
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_birthday_save(hass, connection, msg, store):  # noqa: ANN001, ANN201
    fields = {k: msg[k] for k in ("name", "date", "nickname", "member_id") if k in msg}
    if msg.get("birthday_id"):
        fields["id"] = msg["birthday_id"]
    return store.async_save_birthday(fields)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/birthday/delete", vol.Required("birthday_id"): ID})
@websocket_api.async_response
@with_store
@manager_only
def ws_birthday_delete(hass, connection, msg, store):  # noqa: ANN001, ANN201
    store.async_delete_birthday(msg["birthday_id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/chore/move",
        vol.Required("chore_id"): ID,
        vol.Required("due_date"): DAY,
        vol.Required("member_id"): OPTIONAL_ID,
        vol.Optional("always", default=False): bool,
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_chore_move(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Drag and drop on the board: the chore goes to someone else (or to "whoever has time")."""
    return store.async_move_chore(msg["chore_id"], msg["due_date"], msg["member_id"], msg["always"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/reminders/lists",
        vol.Required("lists"): vol.All(
            [{vol.Required("entity_id"): cv.entity_domain("todo"), vol.Optional("member_id"): OPTIONAL_ID}],
            vol.Length(max=30),
        ),
    }
)
@websocket_api.async_response
@with_store
@manager_only
def ws_reminder_lists(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Which to-do lists (iOS reminders and others) the start page shows, and for whom."""
    registry = er.async_get(hass)
    for entry in msg["lists"]:
        reg = registry.async_get(entry["entity_id"])
        if hass.states.get(entry["entity_id"]) is None or (reg and reg.platform == DOMAIN):
            raise PlannerError("not_found", "Diese Liste gibt es nicht")
    store.async_set_reminder_lists(msg["lists"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/chores/lists",
        vol.Required("lists"): vol.All(
            [{vol.Required("member_id"): ID, vol.Required("entity_id"): cv.entity_domain("todo")}],
            vol.Length(max=20),
        ),
    }
)
@websocket_api.async_response
@with_store
@manager_only
async def ws_chore_lists(hass, connection, msg, store):  # noqa: ANN001, ANN201
    """Whose chores go into which to-do list (e.g. their iOS reminders)."""
    registry = er.async_get(hass)
    for entry in msg["lists"]:
        reg = registry.async_get(entry["entity_id"])
        if hass.states.get(entry["entity_id"]) is None or (reg and reg.platform == DOMAIN):
            raise PlannerError("not_found", "Diese Liste gibt es nicht")
    store.async_set_chore_lists(msg["lists"])
    if store.chore_sync:
        await store.chore_sync.async_sync()
    return {"errors": store.chore_sync.errors if store.chore_sync else {}}
