import assert from "node:assert/strict";
import { test } from "node:test";
import { applyProposals, calendarRole, groupBySource, listRole, proposals, setCalendarRole, setListRole, shortName, suggestOwner } from "../src/lib/owners.ts";
import type { Member } from "../src/shared/types.ts";

const member = (id: string, name: string, role: "adult" | "child" = "adult") =>
  ({ id, name, avatar: "🦊", color: "#000", role, user_id: null, created_at: "" }) as Member;
const members = [member("t", "Tom"), member("j", "Jana Berger"), member("m", "Mila", "child")];

test("short names leave out the iCloud account", () => {
  assert.equal(shortName("tom.berger@example.com Erinnerungen"), "Erinnerungen");
  assert.equal(shortName("Feiertage"), "Feiertage");
});

test("owner from the name, else the account", () => {
  assert.equal(suggestOwner("tom.berger@example.com Mila", members, { calendar: true }), "m");
  assert.equal(suggestOwner("tom.berger@example.com Jana", members, { calendar: true }), "j");
  assert.equal(suggestOwner("tom.berger@example.com Familie", members, { calendar: true }), "family");
  assert.equal(suggestOwner("Schulferien", members, { calendar: true }), "holidays");
  assert.equal(suggestOwner("tom.berger@example.com Erinnerungen", members), "t");
  assert.equal(suggestOwner("Fußball", members, { calendar: true }), null);
});

test("proposals skip what is used, shopping lists, and give the chore list to the account owner", () => {
  const calendars = [
    { entity_id: "calendar.a", name: "tom.berger@example.com Mila" },
    { entity_id: "calendar.b", name: "Feiertage" },
    { entity_id: "calendar.c", name: "Fußball" },
  ];
  const lists = [
    { entity_id: "todo.r", name: "tom.berger@example.com Erinnerungen" },
    { entity_id: "todo.s", name: "tom.berger@example.com Familieneinkäufe" },
    { entity_id: "todo.f", name: "tom.berger@example.com Familienaufgaben" },
    { entity_id: "todo.u", name: "Garten" },
  ];
  const current = { calendars: [{ entity_id: "calendar.b", member_id: null, holidays: true }], reminders: [], chores: [] };
  const found = proposals(calendars, lists, current, members);
  assert.deepEqual(
    found.map((p) => [p.kind, p.entity_id, p.owner]),
    [
      ["calendar", "calendar.a", "m"],
      ["reminders", "todo.r", "t"],
      ["chores", "todo.f", "t"],
    ]
  );
  const next = applyProposals(current, found);
  assert.deepEqual(next.calendars[1], { entity_id: "calendar.a", member_id: "m", holidays: false });
  assert.deepEqual(next.chores, [{ member_id: "t", entity_id: "todo.f" }]);
});

test("roles of calendars and lists", () => {
  let now = { calendars: [{ entity_id: "calendar.a", member_id: "m", holidays: false }], reminders: [], chores: [] } as Parameters<typeof setListRole>[0];
  assert.equal(calendarRole("calendar.a", now), "m");
  assert.equal(calendarRole("calendar.x", now), "off");
  now = setCalendarRole(now, "calendar.a", "holidays");
  assert.deepEqual(now.calendars, [{ entity_id: "calendar.a", member_id: null, holidays: true }]);
  now = setCalendarRole(now, "calendar.a", "off");
  assert.deepEqual(now.calendars, []);
  now = setListRole(now, "todo.r", "r:family");
  assert.equal(listRole("todo.r", now, null), "r:family");
  now = setListRole(now, "todo.f", "c:t");
  now = setListRole(now, "todo.r", "c:t"); // Tom has one chore list: this one replaces todo.f
  assert.deepEqual(now.reminders, []);
  assert.deepEqual(now.chores, [{ member_id: "t", entity_id: "todo.r" }]);
  assert.equal(listRole("todo.r", now, "todo.r"), "shopping");
});

test("grouped by where they come from", () => {
  const groups = groupBySource([
    { entity_id: "todo.z", name: "Zuhause", integration: "bring" },
    { entity_id: "calendar.h", name: "Feiertage" },
    { entity_id: "todo.r", name: "tom.berger@icloud.com Erinnerungen", integration: "caldav" },
  ]);
  assert.deepEqual(groups.map((g) => [g.source.kind, g.source.account, g.items.length]), [
    ["icloud", "tom.berger@icloud.com", 1],
    ["bring", null, 1],
    ["ha", null, 1],
  ]);
});
