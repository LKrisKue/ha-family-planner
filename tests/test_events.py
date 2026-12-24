"""Expanding own events: repetitions, exceptions, daylight saving time, month ends."""

from __future__ import annotations

from datetime import date, datetime
from zoneinfo import ZoneInfo

import pytest

from custom_components.family_planner.logic.events import day_before, expand, from_rrule, to_rrule

TZ = ZoneInfo("Europe/Berlin")


def window(a: str, b: str) -> tuple[datetime, datetime]:
    return datetime.fromisoformat(a).replace(tzinfo=TZ), datetime.fromisoformat(b).replace(tzinfo=TZ)


def event(**kw):
    return {"id": "e", "title": "T", "repeat": "none", "until": None, "exdates": [], **kw}


def test_weekly_keeps_wall_clock_across_dst() -> None:
    e = event(start="2027-03-22T17:00:00+01:00", end="2027-03-22T18:00:00+01:00", repeat="weekly")
    occ = expand(e, *window("2027-03-22", "2027-04-06"), TZ)
    assert [o.start.isoformat() for o in occ] == [
        "2027-03-22T17:00:00+01:00",
        "2027-03-29T17:00:00+02:00",
        "2027-04-05T17:00:00+02:00",
    ]


def test_monthly_skips_missing_days() -> None:
    e = event(start="2027-01-31", end="2027-02-01", repeat="monthly")
    occ = expand(e, *window("2027-01-01", "2027-06-01"), TZ)
    assert [o.start for o in occ] == [date(2027, 1, 31), date(2027, 3, 31), date(2027, 5, 31)]


def test_yearly_on_leap_day() -> None:
    e = event(start="2028-02-29", end="2028-03-01", repeat="yearly")
    assert [o.start.year for o in expand(e, *window("2028-01-01", "2033-01-01"), TZ)] == [2028, 2032]


def test_until_and_exdates() -> None:
    e = event(start="2027-01-04", end="2027-01-05", repeat="daily", until="2027-01-08", exdates=["2027-01-06"])
    occ = expand(e, *window("2027-01-01", "2027-02-01"), TZ)
    assert [o.recurrence_id for o in occ] == ["2027-01-04", "2027-01-05", "2027-01-07", "2027-01-08"]


def test_old_series_jumps_to_window() -> None:
    e = event(start="2000-01-03T08:00:00+01:00", end="2000-01-03T09:00:00+01:00", repeat="daily")
    occ = expand(e, *window("2027-06-01", "2027-06-03"), TZ)
    assert [o.start.day for o in occ] == [1, 2]


def test_multi_day_event_overlapping_window_start() -> None:
    e = event(start="2026-12-22T16:00:00+01:00", end="2026-12-28T12:00:00+01:00")
    assert len(expand(e, *window("2026-12-24", "2026-12-25"), TZ)) == 1
    assert expand(e, *window("2026-12-28T12:00:00", "2026-12-29"), TZ) == []


def test_single_event_has_no_recurrence_id() -> None:
    e = event(start="2027-01-04", end="2027-01-05")
    assert expand(e, *window("2027-01-01", "2027-02-01"), TZ)[0].recurrence_id is None


def test_rrule_round_trip() -> None:
    e = event(start="2027-01-04", end="2027-01-05", repeat="weekly", until="2027-06-30")
    assert to_rrule(e) == "FREQ=WEEKLY;UNTIL=20270630"
    assert from_rrule("FREQ=WEEKLY;UNTIL=20270630") == ("weekly", "2027-06-30")
    assert from_rrule(None) == ("none", None)
    with pytest.raises(ValueError):
        from_rrule("FREQ=WEEKLY;BYDAY=MO,WE")


def test_day_before() -> None:
    assert day_before("2027-03-29T17:00:00+02:00", TZ) == "2027-03-28"
