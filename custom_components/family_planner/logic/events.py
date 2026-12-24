"""Own family events: repeating, with exceptions – expanded into single occurrences.

Stored shape (dates and times in the family's time zone):
- all-day: start/end are "YYYY-MM-DD", end exclusive (the day after the last day)
- timed: start/end are ISO date-times with offset
- repeat: none | daily | weekly | monthly | yearly; until: last allowed day or None
- exdates: occurrence ids (the occurrence's start as stored) that were removed

The occurrence id doubles as Home Assistant's recurrence_id.
"""

from __future__ import annotations

import calendar as month_calendar
from dataclasses import dataclass
from datetime import date, datetime, time, timedelta, tzinfo
from typing import Any

REPEATS = ("none", "daily", "weekly", "monthly", "yearly")
RRULE_FREQ = {"daily": "DAILY", "weekly": "WEEKLY", "monthly": "MONTHLY", "yearly": "YEARLY"}
FREQ_REPEAT = {v: k for k, v in RRULE_FREQ.items()}
MAX_OCCURRENCES = 2000


@dataclass(frozen=True)
class Occurrence:
    event: dict[str, Any]
    start: date | datetime
    end: date | datetime
    recurrence_id: str | None  # None for events without repetition


def parse_moment(value: str, tz: tzinfo) -> date | datetime:
    """'2026-12-24' → date, ISO date-time → aware datetime in tz."""
    if len(value) == 10:
        return date.fromisoformat(value)
    moment = datetime.fromisoformat(value)
    if moment.tzinfo is None:
        moment = moment.replace(tzinfo=tz)
    return moment.astimezone(tz)


def format_moment(value: date | datetime) -> str:
    return value.isoformat()


def _add_months(day: date, months: int) -> date | None:
    """Same day number n months later; None if that day doesn't exist (31 Feb, 29 Feb)."""
    month_index = day.month - 1 + months
    year, month = day.year + month_index // 12, month_index % 12 + 1
    if day.day > month_calendar.monthrange(year, month)[1]:
        return None
    return day.replace(year=year, month=month)


def _step(day: date, repeat: str, n: int) -> date | None:
    if repeat == "daily":
        return day + timedelta(days=n)
    if repeat == "weekly":
        return day + timedelta(weeks=n)
    if repeat == "monthly":
        return _add_months(day, n)
    if repeat == "yearly":
        return _add_months(day, 12 * n)
    return day if n == 0 else None


def _as_local_datetime(value: date | datetime, tz: tzinfo) -> datetime:
    if isinstance(value, datetime):
        return value
    return datetime.combine(value, time.min, tzinfo=tz)


def expand(event: dict[str, Any], start: datetime, end: datetime, tz: tzinfo) -> list[Occurrence]:
    """Occurrences that overlap [start, end). Timed events keep their wall-clock time across DST."""
    first_start = parse_moment(event["start"], tz)
    first_end = parse_moment(event["end"], tz)
    all_day = not isinstance(first_start, datetime)
    repeat = event.get("repeat", "none")
    until = date.fromisoformat(event["until"]) if event.get("until") else None
    exdates = set(event.get("exdates", []))

    if all_day:
        length = first_end - first_start
        anchor_day, wall_time = first_start, None
    else:
        length = first_end - first_start
        anchor_day, wall_time = first_start.date(), first_start.timetz().replace(tzinfo=None)

    result: list[Occurrence] = []
    # Jump close to the window instead of walking from a start years ago
    approx_days = {"daily": 1, "weekly": 7, "monthly": 28, "yearly": 365}.get(repeat)
    n = 0
    if approx_days:
        window_day = start.astimezone(tz).date()
        gap = (window_day - anchor_day).days - length.days - 1
        n = max(0, gap // approx_days - 1)
    for _ in range(MAX_OCCURRENCES):
        day = _step(anchor_day, repeat, n)
        n += 1
        if day is None:
            if repeat == "none":
                break
            continue
        if until and day > until:
            break
        occ_start: date | datetime = day if all_day else datetime.combine(day, wall_time, tzinfo=tz)
        occ_end = occ_start + length
        if _as_local_datetime(occ_start, tz) >= end:
            break
        recurrence_id = None if repeat == "none" else format_moment(occ_start)
        if recurrence_id not in exdates and _as_local_datetime(occ_end, tz) > start:
            result.append(Occurrence(event, occ_start, occ_end, recurrence_id))
        # Zero-length events at the window start still count
        elif occ_start == occ_end and _as_local_datetime(occ_start, tz) >= start and recurrence_id not in exdates:
            result.append(Occurrence(event, occ_start, occ_end, recurrence_id))
        if repeat == "none":
            break
    return result


def to_rrule(event: dict[str, Any]) -> str | None:
    repeat = event.get("repeat", "none")
    if repeat == "none":
        return None
    rule = f"FREQ={RRULE_FREQ[repeat]}"
    if event.get("until"):
        rule += f";UNTIL={event['until'].replace('-', '')}"
    return rule


def from_rrule(rrule: str | None) -> tuple[str, str | None]:
    """Only the simple rules the planner itself writes: FREQ and optionally UNTIL."""
    if not rrule:
        return "none", None
    parts = dict(p.split("=", 1) for p in rrule.upper().split(";") if "=" in p)
    unsupported = set(parts) - {"FREQ", "UNTIL", "INTERVAL", "WKST"}
    if unsupported or parts.get("INTERVAL", "1") != "1" or parts.get("FREQ") not in FREQ_REPEAT:
        raise ValueError("Nur einfache Wiederholungen (täglich, wöchentlich, monatlich, jährlich) gehen hier")
    until = parts.get("UNTIL")
    until_day = f"{until[0:4]}-{until[4:6]}-{until[6:8]}" if until else None
    return FREQ_REPEAT[parts["FREQ"]], until_day


def day_before(occurrence_id: str, tz: tzinfo) -> str:
    """The last day of a series that is cut before this occurrence."""
    moment = parse_moment(occurrence_id, tz)
    day = moment.date() if isinstance(moment, datetime) else moment
    return (day - timedelta(days=1)).isoformat()
