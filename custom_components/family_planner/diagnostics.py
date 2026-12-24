"""Diagnostics: counts only – names and lists stay private."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant

from . import PlannerConfigEntry


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: PlannerConfigEntry) -> dict[str, Any]:
    store = entry.runtime_data
    return {collection: len(items) for collection, items in store.data.items()}
