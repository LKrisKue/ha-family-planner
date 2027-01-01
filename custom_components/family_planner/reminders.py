"""Push notifications: reminders before events, and an overview of the coming week.

Each person's notifications go to their phones: the Home Assistant Companion apps that are
registered with the person's Home Assistant account (iPhone or Android first), unless the
settings name other notify services for them.
"""

from __future__ import annotations

import logging
from collections.abc import Callable
from datetime import date, datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_change, async_track_time_interval
from homeassistant.util import dt as dt_util
from homeassistant.util import slugify

from .const import DOMAIN
from .logic.birthdays import display_name
from .logic.birthdays import occurrences as birthday_occurrences
from .logic.events import expand, parse_moment
from .logic.overlaps import overlapping

if TYPE_CHECKING:
    from .store import PlannerStore

_LOGGER = logging.getLogger(__name__)

PANEL_URL = "/familie/kalender"
PHONE_SYSTEMS = ("ios", "android")
WEEKDAY_SHORT = ("Mo", "Di", "Mi", "Do", "Fr", "Sa", "So")
CATEGORY_EMOJI = {"school": "🎒", "sport": "⚽", "music": "🎵", "doctor": "🩺", "work": "💼", "leisure": "🎈", "family": "🏡"}
MAX_PER_DAY = 4


def phone_services(hass: HomeAssistant) -> list[dict[str, Any]]:
    """All Companion apps: notify service, device name, system and the Home Assistant user"""
    result = []
    for entry in hass.config_entries.async_entries("mobile_app"):
        name = entry.data.get("device_name")
        if not name:
            continue
        service = f"mobile_app_{slugify(name)}"
        if not hass.services.has_service("notify", service):
            continue
        result.append(
            {
                "service": service,
                "name": name,
                "os": str(entry.data.get("os_name") or "").lower(),
                "user_id": entry.data.get("user_id"),
            }
        )
    return sorted(result, key=lambda s: s["name"].lower())


def auto_services(phones: list[dict[str, Any]], user_id: str | None) -> list[str]:
    """The phones of a Home Assistant user; all their devices when none is a phone"""
    if not user_id:
        return []
    own = [p for p in phones if p["user_id"] == user_id]
    phone = [p["service"] for p in own if p["os"] in PHONE_SYSTEMS]
    return phone or [p["service"] for p in own]


def _clock(value: date | datetime) -> str:
    return value.strftime("%H:%M") if isinstance(value, datetime) else ""


class Notifier:
    """Sends the reminders and the weekly overview; lives as long as the config entry."""

    def __init__(self, hass: HomeAssistant, store: PlannerStore) -> None:
        self.hass = hass
        self.store = store
        self._last_tick: datetime | None = None
        self._unsubs: list[Callable[[], None]] = []
        self._preview_unsub: Callable[[], None] | None = None
        self._preview_setting: dict[str, Any] | None = None

    # ─── Lifecycle ─────────────────────────────────────────────────────────

    @callback
    def async_start(self) -> None:
        self._last_tick = dt_util.now()
        self._unsubs.append(async_track_time_interval(self.hass, self._tick, timedelta(seconds=60)))
        self._unsubs.append(self.store.async_listen(self._store_changed))
        self._schedule_preview()

    @callback
    def async_stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        if self._preview_unsub:
            self._preview_unsub()
            self._preview_unsub = None

    @callback
    def _store_changed(self, change: dict[str, Any]) -> None:
        if change.get("collection") == "family" and self.store.family.get("weekly_preview") != self._preview_setting:
            self._schedule_preview()

    @callback
    def _schedule_preview(self) -> None:
        if self._preview_unsub:
            self._preview_unsub()
            self._preview_unsub = None
        setting = dict(self.store.family.get("weekly_preview") or {})
        self._preview_setting = setting
        if not setting.get("enabled"):
            return
        hour, minute = (int(x) for x in str(setting.get("time", "18:00")).split(":"))

        async def fire(now: datetime) -> None:
            if now.isoweekday() == setting.get("weekday", 7):
                await self.async_send_preview()

        self._preview_unsub = async_track_time_change(self.hass, fire, hour=hour, minute=minute, second=0)

    # ─── Recipients ────────────────────────────────────────────────────────

    def services_for(self, member_id: str, phones: list[dict[str, Any]] | None = None) -> list[str]:
        chosen = (self.store.family.get("notify") or {}).get(member_id)
        if chosen is not None:
            return [s for s in chosen if self.hass.services.has_service("notify", s)]
        member = self.store.members.get(member_id)
        return auto_services(phones if phones is not None else phone_services(self.hass), member.get("user_id") if member else None)

    async def async_send(self, member_ids: list[str], title: str, message: str, tag: str) -> list[str]:
        """Sends to the people's devices (each device once); the notify services used"""
        phones = phone_services(self.hass)
        services: list[str] = []
        for member_id in member_ids:
            for service in self.services_for(member_id, phones):
                if service not in services:
                    services.append(service)
        for service in services:
            try:
                await self.hass.services.async_call(
                    "notify",
                    service,
                    {
                        "title": title,
                        "message": message,
                        # iOS opens "url", Android "clickAction"; same tag replaces an older one
                        "data": {"url": PANEL_URL, "clickAction": PANEL_URL, "tag": tag, "group": "familienplaner"},
                    },
                    blocking=True,
                )
            except Exception:  # noqa: BLE001 – one broken phone must not stop the others
                _LOGGER.warning("Benachrichtigung über notify.%s fehlgeschlagen", service, exc_info=True)
        return services

    # ─── Reminders before events ───────────────────────────────────────────

    async def _tick(self, now: datetime | None = None) -> None:
        now = dt_util.now() if now is None else now
        last = self._last_tick or now
        self._last_tick = now
        if now <= last:
            return
        await self.async_remind(last, now)

    async def async_remind(self, after: datetime, until: datetime) -> int:
        """Reminders that fall due in (after, until]; how many went out"""
        tz = dt_util.get_default_time_zone()
        sent = 0
        for event in list(self.store.events.values()):
            minutes = event.get("remind")
            if not minutes:
                continue
            ahead = timedelta(minutes=minutes)
            for occ in expand(event, after + ahead, until + ahead + timedelta(seconds=1), tz):
                start = occ.start if isinstance(occ.start, datetime) else datetime.combine(occ.start, datetime.min.time(), tzinfo=tz)
                due = start - ahead
                if not after < due <= until:
                    continue
                people = list(dict.fromkeys([*event.get("member_ids", []), *([event["responsible_id"]] if event.get("responsible_id") else [])]))
                if not people:
                    people = list(self.store.members)
                title, message = self.reminder_text(event, occ.start, occ.end, minutes)
                await self.async_send(people, title, message, f"event-{event['id']}-{occ.recurrence_id or ''}")
                sent += 1
        return sent

    def _names(self, member_ids: list[str]) -> str:
        return ", ".join(self.store.members[m]["name"] for m in member_ids if m in self.store.members)

    def reminder_text(self, event: dict[str, Any], start: date | datetime, end: date | datetime, minutes: int) -> tuple[str, str]:
        emoji = CATEGORY_EMOJI.get(event.get("category") or "", "⏰")
        if minutes >= 1440:
            when = "morgen"
        elif minutes >= 60:
            when = f"in {minutes // 60} Std."
        else:
            when = f"in {minutes} Min."
        title = f"{emoji} {when}: {event['title']}"
        parts = []
        if isinstance(start, datetime):
            parts.append(f"{_clock(start)}–{_clock(end)} Uhr")
        else:
            parts.append("ganztägig")
        if event.get("location"):
            parts.append(event["location"])
        who = self._names(event.get("member_ids", []))
        if who:
            parts.append(who)
        responsible = self._names([event["responsible_id"]]) if event.get("responsible_id") else ""
        if responsible:
            parts.append(f"🚗 {responsible}")
        return title, " · ".join(parts)

    # ─── The week ahead ────────────────────────────────────────────────────

    async def _calendar_items(self, start: datetime, end: datetime) -> list[dict[str, Any]]:
        """Events of the calendars shown in the planner (not holidays), as plain dicts"""
        items: list[dict[str, Any]] = []
        tz = dt_util.get_default_time_zone()
        own = er.async_get(self.hass).async_get_entity_id("calendar", DOMAIN, f"{self.store.entry_id}_calendar")
        entities = [c["entity_id"] for c in self.store.family.get("calendars", []) if not c.get("holidays") and c["entity_id"] != own]
        owners = {c["entity_id"]: c.get("member_id") for c in self.store.family.get("calendars", [])}
        for event in self.store.events.values():
            for occ in expand(event, start, end, tz):
                items.append(
                    {
                        "title": event["title"],
                        "start": occ.start,
                        "end": occ.end,
                        "members": event.get("member_ids", []),
                        "responsible": event.get("responsible_id"),
                        "category": event.get("category"),
                    }
                )
        if entities:
            try:
                response = await self.hass.services.async_call(
                    "calendar",
                    "get_events",
                    {"entity_id": entities, "start_date_time": start.isoformat(), "end_date_time": end.isoformat()},
                    blocking=True,
                    return_response=True,
                )
            except Exception:  # noqa: BLE001
                _LOGGER.warning("Kalender für die Wochenvorschau nicht lesbar", exc_info=True)
                response = {}
            for entity_id, result in (response or {}).items():
                for e in result.get("events", []):
                    items.append(
                        {
                            "title": e.get("summary") or "",
                            "start": parse_moment(e["start"], tz),
                            "end": parse_moment(e["end"], tz),
                            "members": [owners[entity_id]] if owners.get(entity_id) else [],
                            "responsible": None,
                            "category": None,
                        }
                    )
        return items

    async def async_preview_text(self, today: date | None = None) -> tuple[str, str]:
        """Title and text of the overview of the next seven days (from tomorrow)"""
        tz = dt_util.get_default_time_zone()
        today = today or dt_util.now().date()
        first = today + timedelta(days=1)
        start = datetime.combine(first, datetime.min.time(), tzinfo=tz)
        end = start + timedelta(days=7)
        items = await self._calendar_items(start, end)
        for b in self.store.birthdays.values():
            for day, age in birthday_occurrences(b, first, first + timedelta(days=7)):
                name = display_name(b)
                items.append({"title": f"🎂 {name}" + (f" ({age})" if age else ""), "start": day, "end": day + timedelta(days=1), "members": [], "responsible": None, "category": None})

        lines: list[str] = []
        busy_days = 0
        total_overlaps = 0
        for offset in range(7):
            day = first + timedelta(days=offset)

            def on_day(item: dict[str, Any], day: date = day) -> bool:
                s, e = item["start"], item["end"]
                if isinstance(s, datetime):
                    return s.astimezone(tz).date() == day
                return s <= day < e

            today_items = sorted((i for i in items if on_day(i)), key=lambda i: (isinstance(i["start"], datetime), i["start"] if isinstance(i["start"], datetime) else start))
            if not today_items:
                continue
            busy_days += 1
            clashes = overlapping([(i["start"], i["end"]) for i in today_items if isinstance(i["start"], datetime)])
            total_overlaps += 1 if clashes else 0
            timed = [i for i in today_items if isinstance(i["start"], datetime)]
            texts = []
            for i in today_items[:MAX_PER_DAY]:
                text = (f"{_clock(i['start'].astimezone(tz))} " if isinstance(i["start"], datetime) else "") + i["title"]
                if i.get("responsible") and i["responsible"] in self.store.members:
                    text += f" (🚗 {self.store.members[i['responsible']]['name']})"
                if isinstance(i["start"], datetime) and timed.index(i) in clashes:
                    text += " ⚠️"
                texts.append(text)
            if len(today_items) > MAX_PER_DAY:
                texts.append(f"+{len(today_items) - MAX_PER_DAY}")
            lines.append(f"{WEEKDAY_SHORT[day.weekday()]} {day.day}.{day.month}.: " + ", ".join(texts))

        title = "📅 Die Woche ab " + f"{WEEKDAY_SHORT[first.weekday()]} {first.day}.{first.month}."
        if not lines:
            return title, "Keine Termine in den nächsten sieben Tagen."
        summary = f"{busy_days} Tage mit Terminen"
        if total_overlaps:
            summary += f", ⚠️ an {total_overlaps} Tag{'en' if total_overlaps > 1 else ''} Überschneidungen"
        return title, summary + "\n" + "\n".join(lines)

    async def async_send_preview(self) -> list[str]:
        adults = [m["id"] for m in self.store.members.values() if m.get("role") != "child"]
        title, message = await self.async_preview_text()
        return await self.async_send(adults, title, message, "weekly-preview")
