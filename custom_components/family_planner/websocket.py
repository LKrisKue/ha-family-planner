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

from .const import (
    CATEGORIES,
    COLORS,
    DOMAIN,
    MAX_MEMBER_NAME,
    MAX_NAME,
    MAX_QUANTITY,
    ROLES,
)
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
    ):
        websocket_api.async_register_command(hass, command)


# ─── Subscription ──────────────────────────────────────────────────────────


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
            msg["id"], {"type": "snapshot", "data": store.snapshot(), "session": _session(connection, store)}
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
        vol.Exclusive("text", "input"): text(MAX_NAME + MAX_QUANTITY + 2, 1),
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
