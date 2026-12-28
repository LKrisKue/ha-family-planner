"""Actions for automations: keep the birthday list up to date, e.g. from an iPhone shortcut via a webhook."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.core import HomeAssistant, ServiceCall, SupportsResponse
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
import homeassistant.helpers.config_validation as cv

from .const import DOMAIN, MAX_MEMBER_NAME
from .store import PlannerError, PlannerStore

SET_BIRTHDAY = vol.Schema(
    {
        vol.Required("name"): vol.All(cv.string, vol.Strip, vol.Length(min=1, max=MAX_MEMBER_NAME * 2)),
        # "1958-07-02"; without a year "--07-02" (Apple's 1604 also counts as "no year")
        vol.Required("date"): vol.All(cv.string, vol.Strip, vol.Length(max=12)),
        # Shown instead of the name ("Oma Gisi"); empty keeps the one already saved
        vol.Optional("nickname"): vol.Any(None, vol.All(cv.string, vol.Strip, vol.Length(max=MAX_MEMBER_NAME * 2))),
    }
)
REMOVE_BIRTHDAY = vol.Schema({vol.Required("name"): vol.All(cv.string, vol.Strip, vol.Length(min=1, max=MAX_MEMBER_NAME * 2))})


def _store(hass: HomeAssistant) -> PlannerStore:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise HomeAssistantError("Der Familienplaner ist nicht geladen")
    return entries[0].runtime_data


def async_register_services(hass: HomeAssistant) -> None:
    async def set_birthday(call: ServiceCall) -> dict:
        try:
            birthday = _store(hass).async_save_birthday(dict(call.data), by_name=True)
        except PlannerError as err:
            raise ServiceValidationError(f"{call.data['name']}: {err}") from err
        return {"id": birthday["id"], "name": birthday["name"], "nickname": birthday["nickname"]}

    async def remove_birthday(call: ServiceCall) -> None:
        store = _store(hass)
        birthday = store.birthday_by_name(call.data["name"])
        if birthday:
            store.async_delete_birthday(birthday["id"])

    hass.services.async_register(DOMAIN, "set_birthday", set_birthday, SET_BIRTHDAY, supports_response=SupportsResponse.OPTIONAL)
    hass.services.async_register(DOMAIN, "remove_birthday", remove_birthday, REMOVE_BIRTHDAY)
