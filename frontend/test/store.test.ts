import assert from "node:assert/strict";
import { test } from "node:test";
import { PlannerStore } from "../src/shared/store.ts";
import type { Member, Session, Snapshot } from "../src/shared/types.ts";

const member = (id: string, role: "adult" | "child", user_id: string | null = null): Member => ({
  id, name: id, avatar: "🐻", color: "sky", role, user_id, created_at: "",
});
const session = (over: Partial<Session> = {}): Session => ({
  user_id: "u1", user_name: "Tom", is_admin: false, member_id: "a", can_manage: true, ...over,
});
const snapshot = (): Snapshot => ({
  family: { name: "Test" },
  members: [member("a", "adult", "u1"), member("k", "child")],
  shopping_items: [],
  shopping_suggestions: [],
});

test("changes are applied to the snapshot", () => {
  const store = new PlannerStore();
  store.handle({ type: "snapshot", data: snapshot(), session: session() });
  const item = { id: "i1", name: "Milch", quantity: null, category: "dairy", checked: false, checked_at: null, checked_by: null, added_by: null, created_at: "1" };
  store.handle({ type: "change", collection: "shopping_items", op: "upsert", key: "i1", item });
  store.handle({ type: "change", collection: "shopping_items", op: "upsert", key: "i1", item: { ...item, quantity: "2 l" } });
  assert.equal(store.shopping.length, 1);
  assert.equal(store.shopping[0].quantity, "2 l");
  store.handle({ type: "change", collection: "shopping_items", op: "delete", key: "i1" });
  assert.equal(store.shopping.length, 0);
  store.handle({ type: "change", collection: "family", op: "replace", item: { name: "Neu" } });
  assert.equal(store.data?.family.name, "Neu");
});

test("a child in front of the device cannot manage, even on a parent's login", () => {
  const store = new PlannerStore();
  store.handle({ type: "snapshot", data: snapshot(), session: session() });
  assert.equal(store.active?.id, "a");
  assert.equal(store.canManage, true);
  store.setActive("k");
  assert.equal(store.canManage, false);
});

test("a shared device without own profile has to pick one", () => {
  const store = new PlannerStore();
  store.handle({ type: "snapshot", data: snapshot(), session: session({ member_id: null, can_manage: false }) });
  assert.equal(store.needsProfile, true);
  store.setActive("k");
  assert.equal(store.needsProfile, false);
});

test("the calendar is read once when connecting and then shown from memory", async () => {
  const store = new PlannerStore();
  const calls: string[] = [];
  const day = new Date();
  day.setHours(10, 0, 0, 0);
  const event = { uid: "e1", summary: "Schwimmkurs", start: { dateTime: day.toISOString() }, end: { dateTime: new Date(day.getTime() + 3600e3).toISOString() } };
  (store as unknown as { hass: unknown }).hass = {
    callApi: async (_m: string, path: string) => {
      calls.push(path);
      await new Promise((r) => setTimeout(r, 20));
      return [event];
    },
  };
  const data = { ...snapshot(), events: [], family: { name: "Test", calendars: [{ entity_id: "calendar.familie", member_id: null, holiday: false }] } } as unknown as Snapshot;
  store.handle({ type: "snapshot", data, session: session() });
  assert.equal(calls.length, 1, "one larger window is read right after connecting");
  // Opening the start page meanwhile waits for that window instead of asking again
  const today = new Date(day);
  today.setHours(0, 0, 0, 0);
  store.loadCalendar(today, new Date(today.getTime() + 2 * 86400e3));
  assert.equal(calls.length, 1);
  await new Promise((r) => setTimeout(r, 50));
  assert.deepEqual(store.calendar?.items.map((o) => o.title), ["Schwimmkurs"]);
  assert.equal(store.calendar?.loading, false);
  // Another view inside the known window: shown at once, nothing read
  store.loadCalendar(today, new Date(today.getTime() + 7 * 86400e3));
  assert.equal(calls.length, 1);
  assert.equal(store.calendar?.items.length, 1);
  // An own event changed: read again
  store.handle({ type: "change", collection: "events", op: "delete", key: "x" });
  assert.equal(calls.length, 2);
});
