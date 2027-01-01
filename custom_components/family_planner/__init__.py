"""Familienplaner: shopping, meals, chores and calendar of the family – locally in Home Assistant."""

from __future__ import annotations

import pathlib

from homeassistant.components import panel_custom
from homeassistant.components.frontend import async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN, PANEL_PATH, PANEL_URL, STATIC_URL, VERSION
from .services import async_register_services
from .store import PlannerStore
from .chore_sync import ChoreListSync
from .reminders import Notifier
from .sync import ShoppingSync
from .websocket import async_register_websocket

PLATFORMS = [Platform.CALENDAR, Platform.SENSOR, Platform.TODO]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type PlannerConfigEntry = ConfigEntry[PlannerStore]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Static files and WebSocket commands (once); the panel follows the config entry."""
    folder = pathlib.Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths([StaticPathConfig(STATIC_URL, str(folder), True)])
    async_register_websocket(hass)
    async_register_services(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: PlannerConfigEntry) -> bool:
    store = PlannerStore(hass, entry.entry_id, entry.title)
    await store.async_load()
    entry.runtime_data = store
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name="family-planner-panel",
        module_url=f"{PANEL_URL}?v={VERSION}",
        sidebar_title="Familie",
        sidebar_icon="mdi:home-heart",
        require_admin=False,
        config={},
        embed_iframe=False,
    )
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    store.sync = ShoppingSync(hass, store)
    store.sync.async_start()
    store.chore_sync = ChoreListSync(hass, store)
    store.chore_sync.async_start()
    store.notifier = Notifier(hass, store)
    store.notifier.async_start()
    return True


async def async_unload_entry(hass: HomeAssistant, entry: PlannerConfigEntry) -> bool:
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        if entry.runtime_data.sync:
            entry.runtime_data.sync.async_stop()
        if entry.runtime_data.chore_sync:
            entry.runtime_data.chore_sync.async_stop()
        if entry.runtime_data.notifier:
            entry.runtime_data.notifier.async_stop()
        async_remove_panel(hass, PANEL_PATH)
        await entry.runtime_data.async_flush()
    return unloaded


async def async_remove_entry(hass: HomeAssistant, entry: PlannerConfigEntry) -> None:
    """Deleting the integration deletes the family's data."""
    await PlannerStore(hass, entry.entry_id, entry.title).async_remove()
