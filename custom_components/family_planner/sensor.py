"""Today's meals as a sensor – for the dashboard, a morning announcement or "what's for dinner?"."""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from homeassistant.components.sensor import SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.event import async_track_point_in_time
from homeassistant.util import dt as dt_util

from . import PlannerConfigEntry
from .const import DOMAIN
from .store import PlannerStore


async def async_setup_entry(
    hass: HomeAssistant, entry: PlannerConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities([MealsTodaySensor(entry.runtime_data, entry.entry_id)])


class MealsTodaySensor(SensorEntity):
    """State: dinner (or lunch) of today; attributes: both meals of today and tomorrow."""

    _attr_has_entity_name = True
    _attr_translation_key = "meals_today"
    _attr_should_poll = False
    _attr_icon = "mdi:silverware-fork-knife"

    def __init__(self, store: PlannerStore, entry_id: str) -> None:
        self._store = store
        self._attr_unique_id = f"{entry_id}_meals_today"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=store.family.get("name") or "Familienplaner",
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        @callback
        def changed(change: dict[str, Any]) -> None:
            if change["collection"] in ("meal_plan", "recipes"):
                self.async_write_ha_state()

        self.async_on_remove(self._store.async_listen(changed))
        self._schedule_midnight()

    @callback
    def _schedule_midnight(self) -> None:
        """A new day, new meals."""
        midnight = dt_util.start_of_local_day() + timedelta(days=1, seconds=1)

        @callback
        def tick(_now: datetime) -> None:
            self.async_write_ha_state()
            self._schedule_midnight()

        self.async_on_remove(async_track_point_in_time(self.hass, tick, midnight))

    def _meal(self, day: str, slot: str) -> str | None:
        entry = next((e for e in self._store.meal_plan.values() if e["date"] == day and e["slot"] == slot), None)
        return entry["title"] if entry else None

    @property
    def native_value(self) -> str | None:
        today = dt_util.now().date().isoformat()
        return self._meal(today, "dinner") or self._meal(today, "lunch")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        today = dt_util.now().date()
        tomorrow = (today + timedelta(days=1)).isoformat()
        return {
            "lunch": self._meal(today.isoformat(), "lunch"),
            "dinner": self._meal(today.isoformat(), "dinner"),
            "tomorrow_lunch": self._meal(tomorrow, "lunch"),
            "tomorrow_dinner": self._meal(tomorrow, "dinner"),
        }
