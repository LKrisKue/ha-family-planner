import assert from "node:assert/strict";
import { test } from "node:test";
import { categoryKey, overlapKeys } from "../src/lib/categories.ts";

const at = (key: string, from: string, to: string, allDay = false) => ({
  key,
  allDay,
  holiday: false,
  start: new Date(`2027-01-05T${from}:00`),
  end: new Date(`2027-01-05T${to}:00`),
});

test("overlapping afternoon", () => {
  const keys = overlapKeys([at("fussball", "16:00", "17:00"), at("klavier", "16:30", "17:30"), at("anruf", "17:30", "18:00"), at("ganztag", "00:00", "23:59", true), at("besuch", "08:00", "23:00")]);
  assert.deepEqual([...keys].sort(), ["fussball", "klavier"]);
});

test("category keys", () => {
  assert.equal(categoryKey({ own: true, category: "sport" }), "sport");
  assert.equal(categoryKey({ own: true, category: null }), "none");
  assert.equal(categoryKey({ own: false, category: "sport" }), "none");
});
