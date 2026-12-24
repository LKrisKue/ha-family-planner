"""The family's own events as a calendar entity – visible in Home Assistant's calendar, cards and automations.

It can also be edited from Home Assistant's calendar panel; repetitions are limited to what
the planner itself offers (daily, weekly, monthly, yearly, optionally until a day).
"""

from __future__ import annotations

from datetime import date, datetime, timedelta
from typing import Any

from homeassistant.components.calendar import (
    CalendarEntity,
    CalendarEntityFeature,
    CalendarEvent,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from . import PlannerConfigEntry
from .const import DOMAIN
from .logic.events import Occurrence, expand, from_rrule, to_rrule
from .store import PlannerError, PlannerStore

UPCOMING_DAYS = 400


async def async_setup_entry(
    hass: HomeAssistant, entry: PlannerConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities([FamilyCalendarEntity(entry.runtime_data, entry.entry_id)])


def _event_of(occurrence: Occurrence) -> CalendarEvent:
    event = occurrence.event
    return CalendarEvent(
        start=occurrence.start,
        end=occurrence.end,
        summary=event["title"],
        description=event.get("notes"),
        location=event.get("location"),
        uid=event["id"],
        recurrence_id=occurrence.recurrence_id,
        rrule=to_rrule(event),
    )


def _moment(value: date | datetime) -> str:
    if isinstance(value, datetime):
        return dt_util.as_local(value).isoformat()
    return value.isoformat()


def _fields_from_ha(event: dict[str, Any]) -> dict[str, Any]:
    """Home Assistant's event fields (dtstart, dtend, summary, …) → the planner's."""
    try:
        repeat, until = from_rrule(event.get("rrule"))
    except ValueError as err:
        raise HomeAssistantError(str(err)) from err
    return {
        "title": event["summary"],
        "start": _moment(event["dtstart"]),
        "end": _moment(event["dtend"]),
        "repeat": repeat,
        "until": until,
        "location": event.get("location"),
        "notes": event.get("description"),
    }


class FamilyCalendarEntity(CalendarEntity):
    _attr_has_entity_name = True
    _attr_translation_key = "family_calendar"
    _attr_should_poll = False
    _attr_supported_features = (
        CalendarEntityFeature.CREATE_EVENT | CalendarEntityFeature.DELETE_EVENT | CalendarEntityFeature.UPDATE_EVENT
    )

    def __init__(self, store: PlannerStore, entry_id: str) -> None:
        self._store = store
        self._attr_unique_id = f"{entry_id}_calendar"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry_id)},
            name=store.family.get("name") or "Familienplaner",
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        @callback
        def changed(change: dict[str, Any]) -> None:
            if change["collection"] == "events":
                self.async_write_ha_state()

        self.async_on_remove(self._store.async_listen(changed))

    @property
    def event(self) -> CalendarEvent | None:
        """The current or next event (state "on" while one is running)."""
        now = dt_util.now()
        tz = dt_util.get_default_time_zone()
        occurrences = [
            o
            for e in self._store.events.values()
            for o in expand(e, now, now + timedelta(days=UPCOMING_DAYS), tz)
        ]
        if not occurrences:
            return None

        def start_key(o: Occurrence) -> datetime:
            s = o.start
            return s if isinstance(s, datetime) else datetime.combine(s, datetime.min.time(), tzinfo=tz)

        return _event_of(min(occurrences, key=start_key))

    async def async_get_events(self, hass: HomeAssistant, start_date: datetime, end_date: datetime) -> list[CalendarEvent]:
        tz = dt_util.get_default_time_zone()
        return [_event_of(o) for e in self._store.events.values() for o in expand(e, start_date, end_date, tz)]

    async def async_create_event(self, **kwargs: Any) -> None:
        self._run(lambda: self._store.async_save_event(_fields_from_ha(kwargs)))

    async def async_update_event(
        self,
        uid: str,
        event: dict[str, Any],
        recurrence_id: str | None = None,
        recurrence_range: str | None = None,
    ) -> None:
        old = self._store.events.get(uid, {})
        fields = {**_fields_from_ha(event), "member_ids": old.get("member_ids", [])}
        if recurrence_id:
            scope = "future" if recurrence_range == "THISANDFUTURE" else "one"
            self._run(lambda: self._store.async_save_occurrence(uid, recurrence_id, scope, fields))
        else:
            self._run(lambda: self._store.async_save_event({**fields, "id": uid}))

    async def async_delete_event(
        self, uid: str, recurrence_id: str | None = None, recurrence_range: str | None = None
    ) -> None:
        scope = "all" if not recurrence_id else "future" if recurrence_range == "THISANDFUTURE" else "one"
        self._run(lambda: self._store.async_delete_event(uid, recurrence_id, scope))

    @staticmethod
    def _run(action: Any) -> None:
        try:
            action()
        except PlannerError as err:
            raise HomeAssistantError(str(err)) from err
