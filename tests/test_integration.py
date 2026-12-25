"""Setup, WebSocket rules and the shopping list entity."""

from __future__ import annotations

from homeassistant.core import HomeAssistant

from custom_components.family_planner.const import DOMAIN

PROFILE = {"name": "Tom", "avatar": "🐻", "color": "sky", "role": "child"}


async def _subscribe(client):
    await client.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    assert (await client.receive_json())["success"]
    return (await client.receive_json())["event"]


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply.get("type") == "result":
            return reply


async def test_setup_registers_panel_and_entity(hass: HomeAssistant, entry) -> None:
    assert "familie" in hass.data["frontend_panels"]
    state = hass.states.get("todo.familie_test_shopping_list")
    assert state is not None
    assert state.state == "0"


async def test_first_user_becomes_adult_and_can_manage(hass, entry, hass_ws_client, hass_admin_user) -> None:
    client = await hass_ws_client(hass)
    first = await _subscribe(client)
    assert first["type"] == "snapshot"
    assert first["data"]["members"] == []
    assert first["data"]["family"]["name"] == "Familie Test"

    reply = await _call(client, type=f"{DOMAIN}/member/save", **PROFILE)
    assert reply["success"], reply
    me = reply["result"]
    # The first profile is always the user's own adult profile
    assert me["role"] == "adult"
    assert me["user_id"] == hass_admin_user.id


async def test_shopping_add_merges_and_learns(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    await _subscribe(client)
    assert (await _call(client, type=f"{DOMAIN}/shopping/add", text="2 l Milch"))["success"]
    assert (await _call(client, type=f"{DOMAIN}/shopping/add", entries=[{"name": "milch", "quantity": "500 ml"}], mode="merge"))["success"]
    store = entry.runtime_data
    items = list(store.shopping.values())
    assert len(items) == 1
    assert items[0]["name"] == "Milch"
    assert items[0]["quantity"] == "2 ½ l"
    assert items[0]["category"] == "dairy"
    assert store.suggestions["milch"]["use_count"] == 1

    # Checked and added again → back from the trolley, not twice
    await _call(client, type=f"{DOMAIN}/shopping/check", item_id=items[0]["id"], checked=True)
    await _call(client, type=f"{DOMAIN}/shopping/add", text="Milch")
    assert len(store.shopping) == 1
    assert not store.shopping[items[0]["id"]]["checked"]


async def test_changes_are_pushed(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    await _subscribe(client)
    await client.send_json_auto_id({"type": f"{DOMAIN}/shopping/add", "text": "Brot"})
    seen = []
    for _ in range(4):
        msg = await client.receive_json()
        seen.append(msg)
        if msg.get("type") == "result":
            break
    changes = [m["event"] for m in seen if m.get("type") == "event"]
    assert any(c["collection"] == "shopping_items" and c["item"]["name"] == "Brot" for c in changes)


async def test_tablet_user_cannot_manage(hass, entry, hass_ws_client, hass_admin_user, hass_read_only_access_token) -> None:
    store = entry.runtime_data
    store.async_save_member({**PROFILE, "role": "adult", "user_id": hass_admin_user.id})
    client = await hass_ws_client(hass, hass_read_only_access_token)
    session = (await _subscribe(client))["session"]
    assert session["can_manage"] is False

    denied = await _call(client, type=f"{DOMAIN}/member/save", name="Kind", avatar="🐰", color="sun", role="child")
    assert not denied["success"]
    assert denied["error"]["code"] == "unauthorized"
    # Shopping is for everyone
    assert (await _call(client, type=f"{DOMAIN}/shopping/add", text="Äpfel"))["success"]


async def test_last_adult_stays(hass, entry, hass_ws_client, hass_admin_user) -> None:
    client = await hass_ws_client(hass)
    await _subscribe(client)
    me = (await _call(client, type=f"{DOMAIN}/member/save", **PROFILE))["result"]
    denied = await _call(client, type=f"{DOMAIN}/member/delete", member_id=me["id"])
    assert denied["error"]["code"] == "last_adult"


async def test_todo_entity_assist_style(hass, entry) -> None:
    entity_id = "todo.familie_test_shopping_list"
    await hass.services.async_call("todo", "add_item", {"item": "3 Bananen"}, target={"entity_id": entity_id}, blocking=True)
    await hass.services.async_call("todo", "add_item", {"item": "Zahnpasta"}, target={"entity_id": entity_id}, blocking=True)
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == "2"
    item = next(i for i in entry.runtime_data.shopping.values() if i["name"] == "Bananen")
    assert item["quantity"] == "3"
    assert item["category"] == "produce"

    await hass.services.async_call(
        "todo", "update_item", {"item": "Bananen", "status": "completed"}, target={"entity_id": entity_id}, blocking=True
    )
    await hass.async_block_till_done()
    assert hass.states.get(entity_id).state == "1"
    assert entry.runtime_data.shopping[item["id"]]["checked"]


async def test_data_survives_reload(hass, entry) -> None:
    entry.runtime_data.async_add_shopping_text("Butter")
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert [i["name"] for i in entry.runtime_data.shopping.values()] == ["Butter"]


async def test_old_suggestions_with_commas_are_tidied(hass, hass_storage) -> None:
    from pytest_homeassistant_custom_component.common import MockConfigEntry

    from custom_components.family_planner.const import DOMAIN

    entry = MockConfigEntry(domain=DOMAIN, data={"family_name": "Familie Test"}, entry_id="tidy")
    hass_storage[f"{DOMAIN}.tidy"] = {
        "version": 1,
        "key": f"{DOMAIN}.tidy",
        "data": {
            "shopping_suggestions": {
                "butter,": {"key": "butter,", "name": "Butter,", "category": "dairy", "use_count": 1, "last_used": "2026-12-24T10:00:00"},
                "butter": {"key": "butter", "name": "Butter", "category": "dairy", "use_count": 3, "last_used": "2026-12-20T10:00:00"},
            }
        },
    }
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    suggestions = entry.runtime_data.suggestions
    assert list(suggestions) == ["butter"]
    assert suggestions["butter"]["use_count"] == 4
    items = entry.runtime_data.async_add_shopping_text("Butter, Käse, Salami")
    assert [i["name"] for i in items] == ["Butter", "Käse", "Salami"]
