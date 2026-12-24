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
