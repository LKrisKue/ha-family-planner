import assert from "node:assert/strict";
import { test } from "node:test";
import { pickWeather } from "../src/lib/weather.ts";

const w = (entity_id: string, attribution?: string) => [entity_id, { entity_id, attributes: { attribution } }] as const;

test("Open-Meteo first, a chosen entity wins", () => {
  const states = Object.fromEntries([w("weather.a_dwd", "Deutscher Wetterdienst"), w("weather.home", "Open-Meteo.com (CC BY 4.0)"), w("sensor.x")]);
  assert.equal(pickWeather(states, null), "weather.home");
  assert.equal(pickWeather(states, "weather.a_dwd"), "weather.a_dwd");
  assert.equal(pickWeather(states, "weather.gone"), "weather.home");
  assert.equal(pickWeather(Object.fromEntries([w("weather.b"), w("weather.a")]), null), "weather.a");
  assert.equal(pickWeather({}, null), undefined);
});
