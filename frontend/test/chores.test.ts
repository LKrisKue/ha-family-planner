import assert from "node:assert/strict";
import { test } from "node:test";
import { assigneeFor, balanceOf, describeRepeat, isDueOn, occurrencesOn } from "../src/lib/chores.ts";
import type { Chore, Completion, Reward } from "../src/shared/types.ts";

const chore = (fields: Partial<Chore> = {}): Chore => ({
  id: "c", title: "Müll", emoji: "🗑️", repeat: "weekly", weekdays: [1, 4], start_date: "2027-01-04", time_of_day: null,
  assignee_id: null, rotation: [], stars: 2, created_by: null, created_at: "", ...fields,
});

// Same cases as tests/test_chores.py: both sides must agree on whose turn it is
test("a weekly rotation takes turns and skips who left", () => {
  const c = chore({ rotation: ["a", "b", "k"] });
  const days = ["2027-01-04", "2027-01-07", "2027-01-11", "2027-01-14"];
  assert.deepEqual(days.map((d) => isDueOn(c, d)), [true, true, true, true]);
  assert.equal(isDueOn(c, "2027-01-05"), false);
  assert.deepEqual(days.map((d) => assigneeFor(c, d, new Set(["a", "b", "k"]))), ["a", "b", "k", "a"]);
  assert.equal(assigneeFor(c, "2027-01-11", new Set(["a", "b"])), "a");
});

test("monthly on the 31st falls on the last day of shorter months", () => {
  const c = chore({ repeat: "monthly", weekdays: [], start_date: "2027-01-31" });
  assert.ok(isDueOn(c, "2027-02-28") && isDueOn(c, "2027-04-30"));
  assert.equal(isDueOn(c, "2027-04-29"), false);
});

test("an open one-off stays on today's list until it is done", () => {
  const c = chore({ repeat: "none", weekdays: [], time_of_day: "evening" });
  const [o] = occurrencesOn("2027-01-06", [c], [], new Set(), true);
  assert.equal(o.overdue, true);
  assert.equal(o.date, "2027-01-04");
  const done: Completion = { key: "c|2027-01-04", chore_id: "c", due_date: "2027-01-04", completed_by: null, completed_at: "", stars: 2 };
  assert.deepEqual(occurrencesOn("2027-01-06", [c], [done], new Set(), true), []);
});

test("saved stars are carried, earned and spent stars", () => {
  const completions: Completion[] = [
    { key: "a", chore_id: "c", due_date: "2027-01-04", completed_by: "k", completed_at: "", stars: 3 },
    { key: "b", chore_id: "c", due_date: "2027-01-05", completed_by: "x", completed_at: "", stars: 5 },
  ];
  const rewards: Reward[] = [
    { id: "r", title: "Eis", emoji: "🍦", member_id: "k", cost: 4, redeemed_at: "2027-01-06", redeemed_by: null, created_at: "" },
    { id: "s", title: "Kino", emoji: "🎬", member_id: "k", cost: 40, redeemed_at: null, redeemed_by: null, created_at: "" },
  ];
  assert.equal(balanceOf("k", { k: 10 }, completions, rewards), 9);
});

test("repeat descriptions read naturally", () => {
  const t = (key: string, vars: Record<string, string | number> = {}) => `${key}:${Object.values(vars).join()}`;
  assert.equal(describeRepeat(chore({ weekdays: [1, 2, 3, 4, 5] }), t, "de"), "chores.repeat.desc.workdays:");
  assert.equal(describeRepeat(chore(), t, "de"), "chores.repeat.desc.weekly:Mo, Do");
});

test("a chore moved for one day", () => {
  const c = chore({ assignee_id: "a", repeat: "daily", weekdays: [], moved: { "2027-01-05": "b", "2027-01-06": "" } });
  const ids = new Set(["a", "b"]);
  assert.equal(assigneeFor(c, "2027-01-04", ids), "a");
  assert.equal(assigneeFor(c, "2027-01-05", ids), "b");
  assert.equal(assigneeFor(c, "2027-01-06", ids), null);
});
