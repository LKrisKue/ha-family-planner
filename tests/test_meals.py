"""Recipes, meal plan, import guard and the meals sensor."""

from __future__ import annotations

from datetime import date, timedelta
from unittest.mock import patch

import pytest

from custom_components.family_planner.const import DOMAIN
from custom_components.family_planner.logic.recipe_parser import iso_duration_to_minutes, parse_recipe_html
from custom_components.family_planner.net import FetchError, assert_public_url

PAGE = """
<html><head>
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebPage"},
 {"@type":["Recipe"],"name":"Spaghetti &amp; Tomatensoße","recipeYield":["4 Portionen"],"prepTime":"PT15M","cookTime":"PT20M",
  "recipeIngredient":["400 g Spaghetti","1 Dose Tomaten","2 Zehen Knoblauch","Salz"],
  "recipeInstructions":[{"@type":"HowToSection","itemListElement":[{"@type":"HowToStep","text":"Nudeln kochen."},{"@type":"HowToStep","text":"<b>Soße</b> rühren."}]}]}]}
</script></head></html>
"""


def test_parser_reads_json_ld() -> None:
    recipe = parse_recipe_html(PAGE, "https://example.org/r")
    assert recipe == {
        "title": "Spaghetti & Tomatensoße",
        "servings": 4,
        "prep_minutes": 35,
        "ingredients": ["400 g Spaghetti", "1 Dose Tomaten", "2 Zehen Knoblauch", "Salz"],
        "steps": ["Nudeln kochen.", "Soße rühren."],
        "source_url": "https://example.org/r",
    }
    assert parse_recipe_html("<html>kein Rezept</html>", "x") is None
    assert iso_duration_to_minutes("PT1H30M") == 90


@pytest.mark.parametrize(
    ("url", "addresses", "code"),
    [
        ("http://homeassistant.local:8123/api", ["192.168.1.5"], "bad_url"),
        ("https://router.fritz.box/", ["192.168.178.1"], "not_public"),
        ("https://localhost/", ["127.0.0.1"], "not_public"),
        ("https://mapped.example/", ["::ffff:10.0.0.1"], "not_public"),
        ("ftp://example.org/", ["93.184.216.34"], "bad_url"),
        ("https://user:pw@example.org/", ["93.184.216.34"], "bad_url"),
    ],
)
async def test_import_only_reaches_public_pages(hass, url, addresses, code) -> None:
    async def resolve(host, port, **kwargs):
        return [(None, None, None, None, (a, port)) for a in addresses]

    with patch.object(hass.loop, "getaddrinfo", resolve), pytest.raises(FetchError) as err:
        await assert_public_url(hass, url)
    assert err.value.code == code


async def test_public_page_passes(hass) -> None:
    async def resolve(host, port, **kwargs):
        return [(None, None, None, None, ("93.184.216.34", port))]

    with patch.object(hass.loop, "getaddrinfo", resolve):
        assert await assert_public_url(hass, "webcal://example.org/cal") == "https://example.org/cal"


async def _call(client, **msg):
    await client.send_json_auto_id(msg)
    while True:
        reply = await client.receive_json()
        if reply.get("type") == "result":
            return reply


async def test_plan_recipe_rename_delete_and_copy(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    recipe = (
        await _call(
            client,
            type=f"{DOMAIN}/recipe/save",
            title="Linsensuppe",
            emoji="🍲",
            servings=4,
            ingredients=[{"amount": 250, "unit": "g", "name": "Linsen"}, {"name": "Salz"}],
        )
    )["result"]
    today = date.today()
    monday = today - timedelta(days=today.weekday())
    store = entry.runtime_data

    planned = await _call(client, type=f"{DOMAIN}/plan/set", date=today.isoformat(), slot="dinner", recipe_id=recipe["id"], servings=2)
    assert planned["success"], planned
    assert store.recipes[recipe["id"]]["last_planned_on"] == today.isoformat()

    # Same slot again: replaced, not added
    await _call(client, type=f"{DOMAIN}/plan/set", date=today.isoformat(), slot="dinner", title="Reste")
    assert [e["title"] for e in store.meal_plan.values()] == ["Reste"]
    assert store.recipes[recipe["id"]]["last_planned_on"] is None

    await _call(client, type=f"{DOMAIN}/plan/set", date=today.isoformat(), slot="lunch", recipe_id=recipe["id"], servings=4)
    await _call(client, type=f"{DOMAIN}/recipe/save", recipe_id=recipe["id"], title="Rote Linsensuppe", emoji="🍲", servings=4)
    assert {e["title"] for e in store.meal_plan.values()} == {"Reste", "Rote Linsensuppe"}

    # Copy this week to next week
    copied = await _call(
        client,
        type=f"{DOMAIN}/plan/copy_week",
        from_monday=monday.isoformat(),
        to_monday=(monday + timedelta(days=7)).isoformat(),
    )
    assert copied["result"]["copied"] == 2

    await _call(client, type=f"{DOMAIN}/recipe/delete", recipe_id=recipe["id"])
    assert all(e["recipe_id"] is None for e in store.meal_plan.values())
    assert "Rote Linsensuppe" in {e["title"] for e in store.meal_plan.values()}


async def test_import_reports_missing_recipe(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)

    async def page(hass_, url):
        return url, "<html>nichts</html>"

    with patch("custom_components.family_planner.websocket.fetch_public_text", page):
        reply = await _call(client, type=f"{DOMAIN}/recipe/import", url="https://example.org/x")
    assert reply["error"]["code"] == "no_recipe"

    async def recipe_page(hass_, url):
        return url, PAGE

    with patch("custom_components.family_planner.websocket.fetch_public_text", recipe_page):
        reply = await _call(client, type=f"{DOMAIN}/recipe/import", url="https://example.org/x")
    assert reply["result"]["title"] == "Spaghetti & Tomatensoße"


async def test_meals_sensor(hass, entry) -> None:
    store = entry.runtime_data
    sensor = next(s.entity_id for s in hass.states.async_all("sensor"))
    assert hass.states.get(sensor).state == "unknown"
    from homeassistant.util import dt as dt_util

    store.async_set_plan_entry(dt_util.now().date().isoformat(), "lunch", None, "Pfannkuchen", None)
    await hass.async_block_till_done()
    state = hass.states.get(sensor)
    assert state.state == "Pfannkuchen"
    assert state.attributes["lunch"] == "Pfannkuchen"
    assert state.attributes["dinner"] is None


async def test_lunch_away_settings(hass, entry, hass_ws_client, hass_read_only_access_token) -> None:
    store = entry.runtime_data
    assert store.family["lunch_away"] == {"weekdays": [], "closed_words": ["Kita geschlossen"]}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "family_planner/meals/lunch_away", "weekdays": [5, 1, 2, 3, 4], "closed_words": ["Kita geschlossen", " Schließtag ", ""]})
    assert (await client.receive_json())["success"]
    assert store.family["lunch_away"] == {"weekdays": [1, 2, 3, 4, 5], "closed_words": ["Kita geschlossen", "Schließtag"]}
    store.async_save_member({"name": "Tom", "avatar": "🐻", "color": "sky", "role": "adult"})
    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    await tablet.send_json_auto_id({"type": "family_planner/meals/lunch_away", "weekdays": [], "closed_words": []})
    assert (await tablet.receive_json())["error"]["code"] == "unauthorized"


async def test_weather_setting(hass, entry, hass_ws_client) -> None:
    store = entry.runtime_data
    assert store.family["weather"] is None
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "family_planner/weather", "entity_id": "weather.home"})
    assert (await client.receive_json())["success"]
    assert store.family["weather"] == "weather.home"
    await client.send_json_auto_id({"type": "family_planner/weather", "entity_id": "sensor.nope"})
    assert not (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "family_planner/weather", "entity_id": None})
    assert (await client.receive_json())["success"]
    assert store.family["weather"] is None
