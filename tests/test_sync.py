"""Shopping list ↔ another to-do list (Bring! in real life, a local to-do list here)."""

from __future__ import annotations

from unittest.mock import patch

from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.family_planner.const import DOMAIN

OTHER = "todo.bring"


async def _other_list(hass, tmp_path):
    hass.config.config_dir = str(tmp_path)
    (tmp_path / ".storage").mkdir(exist_ok=True)
    other = MockConfigEntry(domain="local_todo", data={"todo_list_name": "Bring", "storage_key": "bring"})
    other.add_to_hass(hass)
    assert await hass.config_entries.async_setup(other.entry_id)
    await hass.async_block_till_done()


async def _items(hass):
    response = await hass.services.async_call("todo", "get_items", {}, target={"entity_id": OTHER}, blocking=True, return_response=True)
    return {i["summary"]: i for i in response[OTHER]["items"]}


async def _call(hass, service, data):
    await hass.services.async_call("todo", service, data, target={"entity_id": OTHER}, blocking=True)


async def _ws(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply.get("type") == "result":
            return reply


async def test_both_ways(hass, tmp_path, entry, hass_ws_client) -> None:
    await _other_list(hass, tmp_path)
    store = entry.runtime_data
    await _call(hass, "add_item", {"item": "Kaffee", "description": "500 g"})
    store.async_add_shopping_text("2 l Milch")
    store.async_add_shopping_text("Kaffee")

    client = await hass_ws_client(hass)
    targets = (await _ws(client, type=f"{DOMAIN}/shopping/sync_targets"))["result"]
    # Its own lists are not offered
    assert [t["entity_id"] for t in targets["lists"]] == [OTHER]
    assert (await _ws(client, type=f"{DOMAIN}/shopping/sync", entity_id=OTHER))["success"]

    # First round: same names are linked, the rest is added on both sides
    there = await _items(hass)
    assert set(there) == {"Kaffee", "Milch"}
    assert there["Milch"]["description"] == "2 l"
    here = {i["name"]: i for i in store.shopping.values()}
    assert here["Kaffee"]["quantity"] == "500 g"
    assert all(i["remote_uid"] for i in here.values())

    # Here → there: tick off, rename, delete, add
    store.async_set_checked(here["Milch"]["id"], True)
    store.async_update_shopping(here["Kaffee"]["id"], {"quantity": "1 kg"})
    store.async_add_shopping_text("Eier")
    await store.sync.async_sync()
    there = await _items(hass)
    assert there["Milch"]["status"] == "completed"
    assert there["Kaffee"]["description"] == "1 kg"
    assert "Eier" in there

    store.async_delete_shopping([i["id"] for i in store.shopping.values() if i["name"] == "Eier"])
    await store.sync.async_sync()
    assert "Eier" not in await _items(hass)

    # There → here: new, ticked off, put back, removed
    await _call(hass, "add_item", {"item": "Butter"})
    await _call(hass, "update_item", {"item": "Kaffee", "status": "completed"})
    await _call(hass, "update_item", {"item": "Milch", "status": "needs_action"})
    await store.sync.async_sync()
    here = {i["name"]: i for i in store.shopping.values()}
    assert not here["Butter"]["checked"]
    assert here["Kaffee"]["checked"]
    assert not here["Milch"]["checked"]
    await _call(hass, "remove_item", {"item": ["Butter"]})
    await store.sync.async_sync()
    assert "Butter" not in {i["name"] for i in store.shopping.values()}

    # A round without changes changes nothing (no ping-pong)
    before = await _items(hass)
    await store.sync.async_sync()
    assert await _items(hass) == before

    # Switching off keeps both lists, only the links go
    assert (await _ws(client, type=f"{DOMAIN}/shopping/sync", entity_id=None))["success"]
    assert store.family["shopping_sync"] is None
    assert not any(i.get("remote_uid") for i in store.shopping.values())
    assert "Kaffee" in await _items(hass)


async def test_only_adults_choose_the_list(hass, tmp_path, entry, hass_ws_client, hass_read_only_access_token) -> None:
    await _other_list(hass, tmp_path)
    entry.runtime_data.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    reply = await _ws(tablet, type=f"{DOMAIN}/shopping/sync", entity_id=OTHER)
    assert reply["error"]["code"] == "unauthorized"
    reply = await _ws(await hass_ws_client(hass), type=f"{DOMAIN}/shopping/sync", entity_id="todo.familie_test_shopping_list")
    assert reply["error"]["code"] == "not_found"


async def test_a_rename_that_gets_a_new_uid_keeps_the_item(hass, tmp_path, entry) -> None:
    """Bring! renames by removing the item and adding a new one; the link must follow."""
    await _other_list(hass, tmp_path)
    store = entry.runtime_data
    store.async_add_shopping_text("Mehl")
    await store.sync.async_set_target(OTHER)
    item = next(iter(store.shopping.values()))
    old_uid = item["remote_uid"]
    registry = type(hass.services)
    real_call = registry.async_call

    async def like_bring(self, domain, service, data=None, *args, **kwargs):
        if domain == "todo" and service == "update_item" and "rename" in (data or {}):
            await real_call(self, "todo", "remove_item", {"item": [data["item"]]}, *args, **kwargs)
            return await real_call(self, "todo", "add_item", {"item": data["rename"]}, *args, **kwargs)
        return await real_call(self, domain, service, data, *args, **kwargs)

    with patch.object(registry, "async_call", like_bring):
        store.async_update_shopping(item["id"], {"name": "Dinkelmehl"})
        await store.sync.async_sync()
        await store.sync.async_sync()
    item = store.shopping[item["id"]]
    assert item["name"] == "Dinkelmehl"
    assert item["remote_uid"] not in (None, old_uid)
    assert set(await _items(hass)) == {"Dinkelmehl"}


async def test_reminder_lists(hass, tmp_path, entry, hass_ws_client) -> None:
    await _other_list(hass, tmp_path)
    store = entry.runtime_data
    tom = store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    client = await hass_ws_client(hass)
    reply = await _ws(client, type=f"{DOMAIN}/reminders/lists", lists=[{"entity_id": OTHER, "member_id": tom["id"]}])
    assert reply["success"]
    assert store.family["reminder_lists"] == [{"entity_id": OTHER, "member_id": tom["id"]}]
    reply = await _ws(client, type=f"{DOMAIN}/reminders/lists", lists=[{"entity_id": "todo.familie_test_shopping_list"}])
    assert reply["error"]["code"] == "not_found"
