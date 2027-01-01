import assert from "node:assert/strict";
import { test } from "node:test";
import { dueFields, dueGroup, groupByDue } from "../src/lib/reminders.ts";

const now = new Date(2027, 0, 1, 11, 0); // Friday

test("due groups", () => {
  assert.equal(dueGroup("2026-12-31", now), "overdue");
  assert.equal(dueGroup("2027-01-01T09:00:00+01:00", now), "overdue");
  assert.equal(dueGroup("2027-01-01", now), "today");
  assert.equal(dueGroup("2027-01-02", now), "tomorrow");
  assert.equal(dueGroup("2027-01-07", now), "week");
  assert.equal(dueGroup("2027-01-08", now), "later");
  assert.equal(dueGroup(null, now), "none");
});

test("grouped in order", () => {
  const e = (summary: string, due: string | null) => ({ item: { uid: summary, summary, status: "needs_action" as const, due } });
  const groups = groupByDue([e("a", null), e("b", "2027-01-01"), e("c", "2026-12-01")], now);
  assert.deepEqual(groups.map((g) => [g.group, g.entries.map((x) => x.item.summary)]), [
    ["overdue", ["c"]],
    ["today", ["b"]],
    ["none", ["a"]],
  ]);
});

test("due fields", () => {
  assert.deepEqual(dueFields("", ""), {});
  assert.deepEqual(dueFields("2027-01-02", ""), { due_date: "2027-01-02" });
  assert.deepEqual(dueFields("2027-01-02", "18:30"), { due_datetime: "2027-01-02 18:30:00" });
});
