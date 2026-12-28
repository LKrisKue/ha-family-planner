"""Chores: due days, rotation, stars, rewards, the todo entity – and the lunchbox plans."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.util import dt as dt_util

from custom_components.family_planner.const import DOMAIN
from custom_components.family_planner.logic.chores import assignee_for, is_due_on, occurrences_on


def chore(**kw):
    return {"id": "c", "title": "Müll", "repeat": "weekly", "weekdays": [1, 4], "start_date": "2027-01-04", "rotation": [], "assignee_id": None, "time_of_day": None, **kw}


def test_weekly_rotation_takes_turns() -> None:
    c = chore(rotation=["a", "b", "k"])
    days = ["2027-01-04", "2027-01-07", "2027-01-11", "2027-01-14"]
    assert [is_due_on(c, d) for d in [*days, "2027-01-05"]] == [True, True, True, True, False]
    assert [assignee_for(c, d, {"a", "b", "k"}) for d in days] == ["a", "b", "k", "a"]
    # Someone leaves the family: the others take over
    assert assignee_for(c, "2027-01-11", {"a", "b"}) == "a"


def test_monthly_on_the_31st() -> None:
    c = chore(repeat="monthly", weekdays=[], start_date="2027-01-31")
    assert is_due_on(c, "2027-02-28") and is_due_on(c, "2027-04-30") and not is_due_on(c, "2027-04-29")


def test_open_one_off_shows_as_overdue() -> None:
    c = chore(repeat="none", weekdays=[], start_date="2027-01-04", time_of_day="evening")
    occ = occurrences_on("2027-01-06", [c], {}, set(), include_overdue=True)
    assert occ[0]["overdue"] and occ[0]["date"] == "2027-01-04"
    assert occurrences_on("2027-01-06", [c], {"c|2027-01-04": {}}, set(), include_overdue=True) == []


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply.get("type") == "result":
            return reply


async def test_stars_rewards_and_rights(hass, entry, hass_ws_client, hass_admin_user, hass_read_only_access_token) -> None:
    store = entry.runtime_data
    store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult", "user_id": hass_admin_user.id})
    kid = store.async_save_member({"name": "Mila", "avatar": "🦄", "color": "sun", "role": "child"})
    today = dt_util.now().date().isoformat()
    admin = await hass_ws_client(hass)
    c = (await _call(admin, type=f"{DOMAIN}/chore/save", title="Tisch decken", emoji="🍽️", repeat="daily", start_date=today, assignee_id=kid["id"], stars=3))["result"]
    reward = (await _call(admin, type=f"{DOMAIN}/reward/save", title="Eis", emoji="🍦", member_id=kid["id"], cost=5))["result"]

    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    denied = await _call(tablet, type=f"{DOMAIN}/chore/save", title="X", emoji="🧹", repeat="daily", start_date=today, stars=1)
    assert denied["error"]["code"] == "unauthorized"
    # Ticking off is for everyone; the stars go to whose turn it was
    done = await _call(tablet, type=f"{DOMAIN}/chore/done", chore_id=c["id"], due_date=today, done=True)
    assert done["result"]["completed_by"] == kid["id"]
    assert store.balance(kid["id"]) == 3

    not_enough = await _call(admin, type=f"{DOMAIN}/reward/redeem", reward_id=reward["id"])
    assert not_enough["error"]["code"] == "not_enough"
    yesterday = (dt_util.now().date().replace(day=1)).isoformat()
    store.async_set_done(c["id"], yesterday if yesterday != today else "2026-12-01", True)
    assert (await _call(admin, type=f"{DOMAIN}/reward/redeem", reward_id=reward["id"]))["success"]
    assert store.balance(kid["id"]) == 1

    # Deleting the chore keeps the stars
    await _call(admin, type=f"{DOMAIN}/chore/delete", chore_id=c["id"])
    assert store.balance(kid["id"]) == 1


async def test_chores_today_entity(hass, entry) -> None:
    store = entry.runtime_data
    kid = store.async_save_member({"name": "Mila", "avatar": "🦄", "color": "sun", "role": "child"})
    today = dt_util.now().date().isoformat()
    c = store.async_save_chore({"title": "Zähne putzen", "emoji": "🦷", "repeat": "daily", "start_date": today, "assignee_id": kid["id"], "stars": 1})
    await hass.async_block_till_done()
    entity_id = "todo.familie_test_chores_today"
    assert hass.states.get(entity_id).state == "1"
    items = await hass.services.async_call("todo", "get_items", target={"entity_id": entity_id}, blocking=True, return_response=True)
    assert items[entity_id]["items"][0]["summary"] == "Zähne putzen (Mila)"
    await hass.services.async_call("todo", "update_item", {"item": "Zähne putzen (Mila)", "status": "completed"}, target={"entity_id": entity_id}, blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == "0"
    assert f"{c['id']}|{today}" in store.completions


async def test_lunchbox_import_and_cells(hass, entry, hass_ws_client) -> None:
    store = entry.runtime_data
    kid = store.async_save_member({"name": "Paul", "avatar": "🐢", "color": "mint", "role": "child"})
    client = await hass_ws_client(hass)
    plans = [
        {
            "name": "Herbst/Winter",
            "from_month": 10,
            "to_month": 4,
            "cycle_weeks": 2,
            "cycle_start": "2026-12-07",
            "notes": "Brotdose waschen",
            "items": [
                {"week": 1, "weekday": 1, "box": "Frühstück", "box_order": 0, "member_id": kid["id"], "items": ["Brot", "Apfel ★"]},
                {"week": 1, "weekday": 1, "box": "Obstpause", "box_order": 1, "member_id": None, "items": ["Banane"]},
            ],
        }
    ]
    assert (await _call(client, type=f"{DOMAIN}/lunchbox/import", plans=plans, notes="Keine Nüsse"))["success"]
    assert store.family["lunchbox_notes"] == "Keine Nüsse"
    item = next(i for i in store.data["lunchbox_items"].values() if i["box"] == "Frühstück")
    assert (await _call(client, type=f"{DOMAIN}/lunchbox/cell", item_id=item["id"], items=["Toast"]))["success"]
    assert store.data["lunchbox_items"][item["id"]]["items"] == ["Toast"]
    await _call(client, type=f"{DOMAIN}/lunchbox/cell", item_id=item["id"], items=[])
    assert item["id"] not in store.data["lunchbox_items"]
    await _call(client, type=f"{DOMAIN}/lunchbox/cycle", cycle_start="2026-12-14")
    assert all(p["cycle_start"] == "2026-12-14" for p in store.data["lunchbox_plans"].values())
    # A new import replaces everything
    await _call(client, type=f"{DOMAIN}/lunchbox/import", plans=[{**plans[0], "name": "Neu", "items": []}], notes="")
    assert [p["name"] for p in store.data["lunchbox_plans"].values()] == ["Neu"]
    assert store.data["lunchbox_items"] == {}


async def test_move_chore(hass, entry, hass_ws_client, hass_read_only_access_token) -> None:
    store = entry.runtime_data
    a = store.async_save_member({"name": "Mila", "avatar": "🦄", "color": "sun", "role": "child"})
    b = store.async_save_member({"name": "Paul", "avatar": "🐢", "color": "mint", "role": "child"})
    today = dt_util.now().date().isoformat()
    tomorrow = (dt_util.now().date() + timedelta(days=1)).isoformat()
    c = store.async_save_chore({"title": "Tisch decken", "emoji": "🍽️", "repeat": "daily", "start_date": today, "assignee_id": a["id"], "stars": 1})
    ids = {a["id"], b["id"]}
    client = await hass_ws_client(hass)
    reply = await _call(client, type=f"{DOMAIN}/chore/move", chore_id=c["id"], due_date=today, member_id=b["id"])
    assert reply["success"]
    chore = store.chores[c["id"]]
    assert assignee_for(chore, today, ids) == b["id"]
    assert assignee_for(chore, tomorrow, ids) == a["id"]
    # Ticking it off gives Paul the stars
    assert store.async_set_done(c["id"], today, True)["completed_by"] == b["id"]
    # To "whoever has time" for tomorrow, then to Paul for good
    await _call(client, type=f"{DOMAIN}/chore/move", chore_id=c["id"], due_date=tomorrow, member_id=None)
    assert assignee_for(store.chores[c["id"]], tomorrow, ids) is None
    await _call(client, type=f"{DOMAIN}/chore/move", chore_id=c["id"], due_date=tomorrow, member_id=b["id"], always=True)
    chore = store.chores[c["id"]]
    assert chore["assignee_id"] == b["id"] and tomorrow not in chore["moved"]
    # Taking turns: only one day can be moved
    r = store.async_save_chore({"title": "Müll", "emoji": "🗑️", "repeat": "daily", "start_date": today, "rotation": [a["id"], b["id"]], "stars": 1})
    reply = await _call(client, type=f"{DOMAIN}/chore/move", chore_id=r["id"], due_date=today, member_id=b["id"], always=True)
    assert reply["error"]["code"] == "invalid"
    store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    reply = await _call(tablet, type=f"{DOMAIN}/chore/move", chore_id=c["id"], due_date=today, member_id=a["id"])
    assert reply["error"]["code"] == "unauthorized"
