"""Who is responsible, categories, reminders before events and the weekly overview."""

from __future__ import annotations

from datetime import date, datetime, timedelta

from homeassistant.core import ServiceCall
from homeassistant.util import dt as dt_util

from custom_components.family_planner.logic.overlaps import overlapping
from custom_components.family_planner.reminders import auto_services


def _capture(hass, service: str) -> list[ServiceCall]:
    calls: list[ServiceCall] = []

    async def handler(call: ServiceCall) -> None:
        calls.append(call)

    hass.services.async_register("notify", service, handler)
    return calls


def test_overlaps() -> None:
    assert overlapping([(16, 17), (16.5, 17.5), (17.5, 18)]) == {0, 1}
    assert overlapping([(16, 17), (17, 18)]) == set()


def test_auto_services_prefer_phones() -> None:
    phones = [
        {"service": "mobile_app_ipad", "name": "iPad", "os": "ipados", "user_id": "u1"},
        {"service": "mobile_app_phone", "name": "Phone", "os": "ios", "user_id": "u1"},
        {"service": "mobile_app_other", "name": "Other", "os": "android", "user_id": "u2"},
    ]
    assert auto_services(phones, "u1") == ["mobile_app_phone"]
    assert auto_services([phones[0]], "u1") == ["mobile_app_ipad"]
    assert auto_services(phones, None) == []


async def test_event_fields(hass, entry) -> None:
    store = entry.runtime_data
    tom = store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    event = store.async_save_event(
        {"title": "Fußball", "start": "2027-01-05T16:00:00+01:00", "end": "2027-01-05T17:00:00+01:00", "responsible_id": tom["id"], "category": "sport", "remind": 30}
    )
    assert (event["responsible_id"], event["category"], event["remind"]) == (tom["id"], "sport", 30)
    event = store.async_save_event({**event, "responsible_id": "gone"})
    assert event["responsible_id"] is None


async def test_reminder_goes_to_people_involved(hass, entry) -> None:
    store = entry.runtime_data
    calls = _capture(hass, "mobile_app_tom")
    mila_calls = _capture(hass, "mobile_app_mila")
    tom = store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    mila = store.async_save_member({"name": "Mila", "avatar": "🦊", "color": "rose", "role": "child"})
    store.async_set_notify(tom["id"], ["mobile_app_tom"])
    store.async_set_notify(mila["id"], ["mobile_app_mila"])
    tz = dt_util.get_default_time_zone()
    start = datetime(2027, 1, 5, 16, 0, tzinfo=tz)
    store.async_save_event(
        {
            "title": "Fußball",
            "start": start.isoformat(),
            "end": (start + timedelta(hours=1)).isoformat(),
            "repeat": "weekly",
            "member_ids": [mila["id"]],
            "responsible_id": tom["id"],
            "location": "Sportplatz",
            "remind": 30,
        }
    )
    # Not yet due
    assert await store.notifier.async_remind(start - timedelta(minutes=40), start - timedelta(minutes=31)) == 0
    # The second week: due at 15:30
    week2 = start + timedelta(days=7)
    assert await store.notifier.async_remind(week2 - timedelta(minutes=31), week2 - timedelta(minutes=30)) == 1
    await hass.async_block_till_done()
    assert len(calls) == 1 and len(mila_calls) == 1
    data = calls[0].data
    assert data["title"] == "⏰ in 30 Min.: Fußball"
    assert data["message"] == "16:00–17:00 Uhr · Sportplatz · Mila · 🚗 Tom"
    assert data["data"]["url"] == "/familie/kalender"


async def test_weekly_preview_text(hass, entry) -> None:
    store = entry.runtime_data
    tom = store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    tz = dt_util.get_default_time_zone()
    tue = date(2027, 1, 5)

    def timed(title: str, hour: int, minute: int = 0, **extra):
        s = datetime.combine(tue, datetime.min.time(), tzinfo=tz).replace(hour=hour, minute=minute)
        return store.async_save_event({"title": title, "start": s.isoformat(), "end": (s + timedelta(hours=1)).isoformat(), **extra})

    timed("Fußball", 16, responsible_id=tom["id"])
    timed("Klavier", 16, 30)
    timed("Anruf", 18)
    store.async_save_event({"title": "Kita geschlossen", "start": "2027-01-08", "end": "2027-01-09"})
    store.async_save_birthday({"name": "Oma Gisi", "date": "1950-01-07"})
    title, message = await store.notifier.async_preview_text(date(2027, 1, 3))
    assert title == "📅 Die Woche ab Mo 4.1."
    lines = message.split("\n")
    assert lines[0] == "3 Tage mit Terminen, ⚠️ an 1 Tag Überschneidungen"
    assert lines[1] == "Di 5.1.: 16:00 Fußball (🚗 Tom) ⚠️, 16:30 Klavier ⚠️, 18:00 Anruf"
    assert lines[2] == "Do 7.1.: 🎂 Oma Gisi (77)"
    assert lines[3] == "Fr 8.1.: Kita geschlossen"


async def test_notify_commands(hass, entry, hass_ws_client) -> None:
    store = entry.runtime_data
    calls = _capture(hass, "mobile_app_tom")
    tom = store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "family_planner/notify/set", "member_id": tom["id"], "services": ["mobile_app_tom"]})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "family_planner/notify/test", "member_id": tom["id"]})
    answer = await client.receive_json()
    assert answer["result"] == {"services": ["mobile_app_tom"]}
    assert calls[0].data["title"] == "👋 Test vom Familienplaner"
    await client.send_json_auto_id({"type": "family_planner/notify/targets"})
    targets = (await client.receive_json())["result"]
    assert targets["members"][tom["id"]] == {"auto": [], "services": ["mobile_app_tom"]}
    await client.send_json_auto_id({"type": "family_planner/preview/set", "enabled": True, "weekday": 7, "time": "18:30"})
    assert (await client.receive_json())["success"]
    assert store.family["weekly_preview"] == {"enabled": True, "weekday": 7, "time": "18:30"}
    await client.send_json_auto_id({"type": "family_planner/preview/set", "enabled": True, "weekday": 7, "time": "25:00"})
    assert not (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "family_planner/notify/set", "member_id": tom["id"], "services": None})
    assert (await client.receive_json())["success"]
    assert tom["id"] not in store.family["notify"]
