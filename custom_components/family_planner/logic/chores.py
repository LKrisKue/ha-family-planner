"""When a chore is due and whose turn it is. Mirrors frontend/src/lib/chores.ts.

A chore has repeat none | daily | weekly | monthly, weekdays (ISO 1–7) for weekly, a start date,
either one assignee, a rotation of members (turns follow the occurrences) or nobody (anyone).
"""

from __future__ import annotations

import calendar
from datetime import date, timedelta
from typing import Any

REPEATS = ("none", "daily", "weekly", "monthly")
TIMES_OF_DAY = ("morning", "midday", "evening")


def _day(value: str) -> date:
    return date.fromisoformat(value)


def is_due_on(chore: dict[str, Any], day: str) -> bool:
    if day < chore["start_date"]:
        return False
    repeat = chore["repeat"]
    if repeat == "none":
        return day == chore["start_date"]
    if repeat == "daily":
        return True
    d = _day(day)
    if repeat == "weekly":
        return d.isoweekday() in chore["weekdays"]
    if repeat == "monthly":
        wanted = _day(chore["start_date"]).day
        return d.day == min(wanted, calendar.monthrange(d.year, d.month)[1])
    return False


def occurrence_index(chore: dict[str, Any], day: str) -> int:
    """How many occurrences lie before this day – whose turn it is in a rotation."""
    start, d = _day(chore["start_date"]), _day(day)
    repeat = chore["repeat"]
    if repeat == "daily":
        return (d - start).days
    if repeat == "monthly":
        return (d.year - start.year) * 12 + d.month - start.month
    if repeat == "weekly":
        days = (d - start).days
        weeks = days // 7
        count = weeks * len(chore["weekdays"])
        for i in range(weeks * 7, days):
            if (start + timedelta(days=i)).isoweekday() in chore["weekdays"]:
                count += 1
        return count
    return 0


def assignee_for(chore: dict[str, Any], day: str, member_ids: set[str]) -> str | None:
    # Moved to someone else for this one day ("" = whoever has time)
    moved = chore.get("moved") or {}
    if day in moved:
        return moved[day] if moved[day] in member_ids else None
    rotation = [m for m in chore.get("rotation", []) if m in member_ids]
    if rotation:
        return rotation[occurrence_index(chore, day) % len(rotation)]
    assignee = chore.get("assignee_id")
    return assignee if assignee in member_ids else None


def _time_rank(chore: dict[str, Any]) -> int:
    time = chore.get("time_of_day")
    return TIMES_OF_DAY.index(time) if time in TIMES_OF_DAY else len(TIMES_OF_DAY)


def occurrences_on(
    day: str,
    chores: list[dict[str, Any]],
    completions: dict[str, dict[str, Any]],
    member_ids: set[str],
    include_overdue: bool = False,
) -> list[dict[str, Any]]:
    """All occurrences on one day; for today also one-off chores still open from earlier."""
    result = []
    for chore in chores:
        overdue = (
            include_overdue
            and chore["repeat"] == "none"
            and chore["start_date"] < day
            and f"{chore['id']}|{chore['start_date']}" not in completions
        )
        if not overdue and not is_due_on(chore, day):
            continue
        due = chore["start_date"] if overdue else day
        key = f"{chore['id']}|{due}"
        result.append(
            {
                "key": key,
                "chore": chore,
                "date": due,
                "overdue": overdue,
                "assignee_id": assignee_for(chore, due, member_ids),
                "completion": completions.get(key),
            }
        )
    return sorted(result, key=lambda o: (not o["overdue"], _time_rank(o["chore"]), o["chore"]["title"]))
