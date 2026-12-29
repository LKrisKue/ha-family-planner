import assert from "node:assert/strict";
import { test } from "node:test";
import { applyProposals, assignTo, proposals, shortName, suggestOwner } from "../src/lib/owners.ts";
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

test("editing one person moves calendars over and keeps the others", () => {
  const current = {
    calendars: [
      { entity_id: "calendar.a", member_id: "m", holidays: false },
      { entity_id: "calendar.b", member_id: "t", holidays: false },
      { entity_id: "calendar.h", member_id: null, holidays: true },
    ],
    reminders: [{ entity_id: "todo.r", member_id: null }],
    chores: [{ member_id: "t", entity_id: "todo.f" }],
  };
  const next = assignTo(current, "t", { calendars: ["calendar.a"], reminders: ["todo.r"], chores: null });
  assert.deepEqual(next.calendars, [
    { entity_id: "calendar.h", member_id: null, holidays: true },
    { entity_id: "calendar.a", member_id: "t", holidays: false },
  ]);
  assert.deepEqual(next.reminders, [{ entity_id: "todo.r", member_id: "t" }]);
  assert.deepEqual(next.chores, []);
  // The family's sheet: holiday calendars belong to it too
  const family = assignTo(current, "family", { calendars: ["calendar.h"], holidays: ["calendar.h"], reminders: [] });
  assert.deepEqual(family.calendars.at(-1), { entity_id: "calendar.h", member_id: null, holidays: true });
  assert.deepEqual(family.reminders, []);
  assert.deepEqual(family.chores, current.chores);
});
