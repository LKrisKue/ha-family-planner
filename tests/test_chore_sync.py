"""A person's chores of the next 7 days in their to-do list (iOS reminders in real life)."""

from __future__ import annotations

from datetime import timedelta

from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.family_planner.const import DOMAIN

LIST = "todo.erinnerungen"


async def _list(hass, tmp_path):
    hass.config.config_dir = str(tmp_path)
    (tmp_path / ".storage").mkdir(exist_ok=True)
    other = MockConfigEntry(domain="local_todo", data={"todo_list_name": "Erinnerungen", "storage_key": "erinnerungen"})
    other.add_to_hass(hass)
    assert await hass.config_entries.async_setup(other.entry_id)
    await hass.async_block_till_done()


async def _items(hass):
    r = await hass.services.async_call("todo", "get_items", {}, target={"entity_id": LIST}, blocking=True, return_response=True)
    return r[LIST]["items"]


async def test_chores_go_to_the_list_and_back(hass, tmp_path, entry, hass_ws_client) -> None:
    await _list(hass, tmp_path)
    store = entry.runtime_data
    me = store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    kid = store.async_save_member({"name": "Mila", "avatar": "🦄", "color": "sun", "role": "child"})
    today = dt_util.now().date()
    trash = store.async_save_chore({"title": "Müll", "emoji": "🗑️", "repeat": "weekly", "weekdays": [(today + timedelta(days=d)).isoweekday() for d in (0, 3)], "start_date": today.isoformat(), "assignee_id": me["id"], "stars": 2})
    store.async_save_chore({"title": "Zimmer", "emoji": "🧸", "repeat": "daily", "start_date": today.isoformat(), "assignee_id": kid["id"], "stars": 1})
    await hass.services.async_call("todo", "add_item", {"item": "Eigene Erinnerung"}, target={"entity_id": LIST}, blocking=True)

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": f"{DOMAIN}/chores/lists", "lists": [{"member_id": me["id"], "entity_id": LIST}]})
    assert (await client.receive_json())["success"]

    items = await _items(hass)
    mine = sorted((i["summary"], i["due"]) for i in items if i["summary"].startswith("🗑️"))
    assert mine == [("🗑️ Müll", today.isoformat()), ("🗑️ Müll", (today + timedelta(days=3)).isoformat())]
    # Only my chores, and the list's own items stay untouched
    assert not any("Zimmer" in i["summary"] for i in items)
    assert any(i["summary"] == "Eigene Erinnerung" for i in items)

    # Ticked off on the iPhone → done in the planner, with the stars
    uid = next(i["uid"] for i in items if i["summary"] == "🗑️ Müll" and i["due"] == today.isoformat())
    await hass.services.async_call("todo", "update_item", {"item": uid, "status": "completed"}, target={"entity_id": LIST}, blocking=True)
    await store.chore_sync.async_sync()
    assert store.completions[f"{trash['id']}|{today.isoformat()}"]["completed_by"] == me["id"]

    # Un-ticked in the planner → open again on the iPhone
    store.async_set_done(trash["id"], today.isoformat(), False)
    await store.chore_sync.async_sync()
    assert next(i for i in await _items(hass) if i["uid"] == uid)["status"] == "needs_action"

    # Moved to Mila for today → gone from my list; nothing doubles on further rounds
    store.async_move_chore(trash["id"], today.isoformat(), kid["id"], False)
    await store.chore_sync.async_sync()
    await store.chore_sync.async_sync()
    mine = [i for i in await _items(hass) if i["summary"].startswith("🗑️")]
    assert [i["due"] for i in mine] == [(today + timedelta(days=3)).isoformat()]

    # Chore deleted → its items go; switching the list off leaves the rest alone
    store.async_delete_chore(trash["id"])
    await store.chore_sync.async_sync()
    assert [i["summary"] for i in await _items(hass)] == ["Eigene Erinnerung"]
    await client.send_json_auto_id({"type": f"{DOMAIN}/chores/lists", "lists": []})
    assert (await client.receive_json())["success"]
    assert store.chore_sync_known == {}
