"""Birthdays: saved once, shown every year with the age, filled in by an action (iPhone shortcut → webhook)."""

from __future__ import annotations

from datetime import date, datetime, timedelta

import pytest

from homeassistant.exceptions import ServiceValidationError
from homeassistant.util import dt as dt_util

from custom_components.family_planner.const import DOMAIN
from custom_components.family_planner.logic.birthdays import occurrences, parse_birthday

CAL = "calendar.familie_test_calendar"


def test_parse_and_repeat() -> None:
    assert parse_birthday("1958-07-02") == (1958, 7, 2)
    assert parse_birthday("1604-02-29") == (None, 2, 29)
    assert parse_birthday("--12-24") == (None, 12, 24)
    for bad in ("1958-02-30", "02.07.1958", "2999-01-01"):
        with pytest.raises(ValueError):
            parse_birthday(bad)
    leap = {"name": "Lia", "year": 2020, "month": 2, "day": 29}
    assert occurrences(leap, date(2027, 1, 1), date(2029, 1, 1)) == [(date(2027, 2, 28), 7), (date(2028, 2, 29), 8)]
    # Not before being born
    assert occurrences(leap, date(2019, 1, 1), date(2020, 12, 31)) == [(date(2020, 2, 29), 0)]


async def test_action_and_calendar(hass, entry, hass_ws_client) -> None:
    store = entry.runtime_data
    await hass.config.async_set_time_zone("Europe/Berlin")
    response = await hass.services.async_call(DOMAIN, "set_birthday", {"name": " Oma  Erika ", "date": "1956-03-14"}, blocking=True, return_response=True)
    assert response["name"] == "Oma Erika"
    # The same name again only updates it (running the shortcut twice makes no duplicates)
    await hass.services.async_call(DOMAIN, "set_birthday", {"name": "Oma Erika", "date": "1956-03-15"}, blocking=True)
    await hass.services.async_call(DOMAIN, "set_birthday", {"name": "Patenkind", "date": "1604-06-01"}, blocking=True)
    assert len(store.birthdays) == 2
    assert next(b for b in store.birthdays.values() if b["name"] == "Oma Erika")["day"] == 15
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "set_birthday", {"name": "X", "date": "irgendwann"}, blocking=True)

    year = dt_util.now().year + 1
    start = dt_util.as_utc(datetime(year, 1, 1, tzinfo=dt_util.get_default_time_zone()))
    events = await hass.services.async_call(
        "calendar", "get_events", {"start_date_time": start, "end_date_time": start + timedelta(days=366)},
        target={"entity_id": CAL}, blocking=True, return_response=True,
    )
    summaries = sorted(e["summary"] for e in events[CAL]["events"])
    assert summaries == [f"🎂 Oma Erika ({year - 1956})", "🎂 Patenkind"]
    march = next(e for e in events[CAL]["events"] if "Oma" in e["summary"])
    assert march["start"] == f"{year}-03-15"

    # Kept in the planner: the calendar does not change them
    uid = f"birthday-{next(iter(store.birthdays))}"
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "calendar/event/delete", "entity_id": CAL, "uid": uid})
    assert not (await client.receive_json())["success"]

    await hass.services.async_call(DOMAIN, "remove_birthday", {"name": "Patenkind"}, blocking=True)
    assert [b["name"] for b in store.birthdays.values()] == ["Oma Erika"]


async def test_ws_rights(hass, entry, hass_ws_client, hass_read_only_access_token) -> None:
    entry.runtime_data.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    await tablet.send_json_auto_id({"type": f"{DOMAIN}/birthday/save", "name": "Mila", "date": "2021-05-03"})
    assert (await tablet.receive_json())["error"]["code"] == "unauthorized"
    admin = await hass_ws_client(hass)
    await admin.send_json_auto_id({"type": f"{DOMAIN}/birthday/save", "name": "Mila", "date": "2021-05-03"})
    reply = await admin.receive_json()
    assert reply["result"]["year"] == 2021


def test_salutations_are_dropped() -> None:
    from custom_components.family_planner.logic.birthdays import clean_name

    assert clean_name("Frau Erika Muster") == "Erika Muster"
    assert clean_name("Herr Dr. med. Hans  Meier") == "Hans Meier"
    assert clean_name("Prof. Dr. Lea Berg") == "Lea Berg"
    assert clean_name("Frauke Herrmann") == "Frauke Herrmann"
    assert clean_name("Herr") == "Herr"


async def test_old_names_are_tidied(hass, hass_storage) -> None:
    from pytest_homeassistant_custom_component.common import MockConfigEntry

    entry = MockConfigEntry(domain=DOMAIN, data={}, entry_id="bd")
    hass_storage[f"{DOMAIN}.bd"] = {
        "version": 1,
        "key": f"{DOMAIN}.bd",
        "data": {
            "birthdays": {
                "a": {"id": "a", "name": "Frau Erika Muster", "year": 1956, "month": 3, "day": 14, "member_id": None, "created_at": "2026-12-27T10:00:00"},
                "b": {"id": "b", "name": "Erika Muster", "year": None, "month": 3, "day": 15, "member_id": None, "created_at": "2026-12-27T11:00:00"},
                "c": {"id": "c", "name": "Herr Hans Meier", "year": None, "month": 1, "day": 2, "member_id": None, "created_at": "2026-12-27T10:00:00"},
            }
        },
    }
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    birthdays = sorted(entry.runtime_data.birthdays.values(), key=lambda b: b["name"])
    assert [(b["name"], b["year"], b["day"]) for b in birthdays] == [("Erika Muster", 1956, 15), ("Hans Meier", None, 2)]
    # Sending the contact again (with salutation) updates instead of duplicating
    await hass.services.async_call(DOMAIN, "set_birthday", {"name": "Frau Erika Muster", "date": "1956-03-14"}, blocking=True)
    assert len(entry.runtime_data.birthdays) == 2


async def test_nickname(hass, entry, hass_ws_client) -> None:
    store = entry.runtime_data
    await hass.services.async_call(DOMAIN, "set_birthday", {"name": "Gisela Berg", "date": "1956-03-14", "nickname": "Oma Gisi"}, blocking=True)
    b = next(iter(store.birthdays.values()))
    assert b["nickname"] == "Oma Gisi"
    # Sent again without a nickname: the saved one stays
    await hass.services.async_call(DOMAIN, "set_birthday", {"name": "Gisela Berg", "date": "1956-03-14", "nickname": ""}, blocking=True)
    assert store.birthdays[b["id"]]["nickname"] == "Oma Gisi"
    events = await hass.services.async_call(
        "calendar", "get_events",
        {"start_date_time": dt_util.now(), "end_date_time": dt_util.now() + timedelta(days=370)},
        target={"entity_id": CAL}, blocking=True, return_response=True,
    )
    assert events[CAL]["events"][0]["summary"].startswith("🎂 Oma Gisi (")
    # In the planner the nickname can be cleared again
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": f"{DOMAIN}/birthday/save", "birthday_id": b["id"], "name": "Gisela Berg", "date": "1956-03-14", "nickname": ""})
    assert (await client.receive_json())["result"]["nickname"] is None
