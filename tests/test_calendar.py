"""The own calendar: WebSocket, splitting series, and Home Assistant's calendar services."""

from __future__ import annotations

from custom_components.family_planner.const import DOMAIN


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply.get("type") == "result":
            return reply


def _calendar_entity(hass) -> str:
    return next(s.entity_id for s in hass.states.async_all("calendar"))


async def _events(hass, entity_id, start, end):
    result = await hass.services.async_call(
        "calendar",
        "get_events",
        {"start_date_time": start, "end_date_time": end},
        target={"entity_id": entity_id},
        blocking=True,
        return_response=True,
    )
    return result[entity_id]["events"]


async def test_snapshot_names_own_calendar(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    await client.receive_json()
    snapshot = (await client.receive_json())["event"]["data"]
    assert snapshot["own_calendar"] == _calendar_entity(hass)
    assert snapshot["events"] == []


async def test_weekly_event_and_one_changed_occurrence(hass, entry, hass_ws_client) -> None:
    await hass.config.async_set_time_zone("Europe/Berlin")
    client = await hass_ws_client(hass)
    reply = await _call(
        client,
        type=f"{DOMAIN}/event/save",
        title="Schwimmen",
        start="2027-01-04T16:00:00+01:00",
        end="2027-01-04T17:00:00+01:00",
        repeat="weekly",
    )
    assert reply["success"], reply
    series = reply["result"]
    entity_id = _calendar_entity(hass)
    events = await _events(hass, entity_id, "2027-01-04 00:00:00", "2027-01-26 00:00:00")
    assert [e["start"] for e in events] == [
        "2027-01-04T16:00:00+01:00",
        "2027-01-11T16:00:00+01:00",
        "2027-01-18T16:00:00+01:00",
        "2027-01-25T16:00:00+01:00",
    ]

    # Only on the 11th later
    moved = await _call(
        client,
        type=f"{DOMAIN}/event/save",
        event_id=series["id"],
        occurrence="2027-01-11T16:00:00+01:00",
        scope="one",
        title="Schwimmen",
        start="2027-01-11T17:00:00+01:00",
        end="2027-01-11T18:00:00+01:00",
    )
    assert moved["success"], moved
    events = await _events(hass, entity_id, "2027-01-04 00:00:00", "2027-01-26 00:00:00")
    assert sorted(e["start"] for e in events) == [
        "2027-01-04T16:00:00+01:00",
        "2027-01-11T17:00:00+01:00",
        "2027-01-18T16:00:00+01:00",
        "2027-01-25T16:00:00+01:00",
    ]

    # From the 18th on: gone
    await _call(client, type=f"{DOMAIN}/event/delete", event_id=series["id"], occurrence="2027-01-18T16:00:00+01:00", scope="future")
    events = await _events(hass, entity_id, "2027-01-04 00:00:00", "2027-02-26 00:00:00")
    assert len(events) == 2


async def test_end_before_start_is_refused(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    reply = await _call(client, type=f"{DOMAIN}/event/save", title="X", start="2027-01-05", end="2027-01-04")
    assert reply["error"]["code"] == "invalid"


async def test_home_assistant_calendar_can_create_and_delete(hass, entry) -> None:
    await hass.config.async_set_time_zone("Europe/Berlin")
    entity_id = _calendar_entity(hass)
    await hass.services.async_call(
        "calendar",
        "create_event",
        {"summary": "Elternabend", "start_date_time": "2027-02-02 19:30:00", "end_date_time": "2027-02-02 21:00:00"},
        target={"entity_id": entity_id},
        blocking=True,
    )
    events = list(entry.runtime_data.events.values())
    assert events[0]["title"] == "Elternabend"
    assert events[0]["start"].startswith("2027-02-02T19:30:00")
    assert events[0]["member_ids"] == []


async def test_calendar_settings_only_for_managers(hass, entry, hass_ws_client, hass_read_only_access_token, hass_admin_user) -> None:
    store = entry.runtime_data
    store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult", "user_id": hass_admin_user.id})
    kid = store.async_save_member({"name": "Paul", "avatar": "🐢", "color": "mint", "role": "child"})
    admin = await hass_ws_client(hass)
    ok = await _call(
        admin,
        type=f"{DOMAIN}/calendar/settings",
        calendars=[
            {"entity_id": "calendar.paul", "member_id": kid["id"]},
            {"entity_id": "calendar.feiertage", "holidays": True},
            {"entity_id": "calendar.paul"},
        ],
    )
    assert ok["success"], ok
    assert store.family["calendars"] == [
        {"entity_id": "calendar.paul", "member_id": kid["id"], "holidays": False},
        {"entity_id": "calendar.feiertage", "member_id": None, "holidays": True},
    ]
    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    denied = await _call(tablet, type=f"{DOMAIN}/calendar/settings", calendars=[])
    assert denied["error"]["code"] == "unauthorized"
