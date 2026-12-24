import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { boxesOn, cycleStartFor, cycleWeek, mergeRows, packingDay, parseLunchboxWorkbook, planFor, shoppingCandidates } from "../src/lib/lunchbox.ts";
import { readXlsx } from "../src/lib/xlsx.ts";
import type { LunchboxItem, LunchboxPlan } from "../src/shared/types.ts";

const fixture = () => {
  const bytes = readFileSync(new URL("./fixtures/kita-boxen.xlsx", import.meta.url));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
};

test("an Excel plan is read with weeks, merged box cells, children, season and notes", async () => {
  const parsed = parseLunchboxWorkbook(await readXlsx(fixture()));
  assert.equal(parsed.plans.length, 1);
  const [plan] = parsed.plans;
  assert.equal(plan.name, "Herbst/Winter");
  assert.deepEqual([plan.fromMonth, plan.toMonth, plan.cycleWeeks], [10, 4, 2]);
  assert.deepEqual(parsed.kids, ["Ida", "Ole"]);
  const oleMonday = plan.entries.find((e) => e.week === 1 && e.weekday === 1 && e.kid === "Ole");
  // The second row of a merged cell still belongs to the box above
  assert.equal(oleMonday?.box, "Frühstück");
  assert.deepEqual(oleMonday?.items, ["½ Brot mit Käse", "Apfelspalten"]);
  assert.match(parsed.notes, /Nüsse – bitte keine ganzen Nüsse/);
});

test("something that is not a workbook is refused", async () => {
  await assert.rejects(readXlsx(new TextEncoder().encode("kein Excel").buffer as ArrayBuffer), /not_xlsx/);
});

const plan = (fields: Partial<LunchboxPlan> = {}): LunchboxPlan => ({
  id: "p", name: "Winter", from_month: 10, to_month: 4, cycle_weeks: 2, cycle_start: "2026-12-07", notes: null, created_at: "", ...fields,
});

test("the season plan for the month and the week of the rhythm", () => {
  const winter = plan();
  const summer = plan({ id: "s", from_month: 5, to_month: 9 });
  assert.equal(planFor([summer, winter], new Date(2027, 0, 12))?.id, "p");
  assert.equal(planFor([summer, winter], new Date(2027, 6, 1))?.id, "s");
  assert.equal(cycleWeek(winter, new Date(2026, 11, 9)), 1);
  assert.equal(cycleWeek(winter, new Date(2026, 11, 16)), 2);
  assert.equal(cycleWeek(winter, new Date(2026, 11, 2)), 2);
  assert.equal(cycleStartFor(new Date(2026, 11, 24), 2), "2026-12-14");
});

test("boxes of a day, identical rows merged", () => {
  const item = (id: string, member: string, items: string[], box = "Frühstück", order = 0): LunchboxItem => ({
    id, plan_id: "p", week: 1, weekday: 3, box, box_order: order, member_id: member, items,
  });
  const items = [item("1", "a", ["Toast"]), item("2", "b", ["Toast"]), item("3", "a", ["Gurke"], "Obst", 1)];
  const boxes = boxesOn(plan(), items, new Date(2026, 11, 9));
  assert.deepEqual(boxes.map((b) => b.box), ["Frühstück", "Obst"]);
  assert.equal(mergeRows(boxes[0].rows).length, 1);
});

test("packing in the afternoon is for the next weekday", () => {
  assert.equal(packingDay(new Date(2026, 11, 25, 15)).getDate(), 28);
  assert.equal(packingDay(new Date(2026, 11, 23, 8)).getDate(), 23);
});

test("box items become things to buy", () => {
  assert.deepEqual(shoppingCandidates([["½ Brot mit Käse", "Apfelspalten ★"], ["Müsli (Haferflocken + Cornflakes)", "Kohlrabi-Sticks"]]), [
    "Brot", "Käse", "Apfel", "Haferflocken", "Cornflakes", "Kohlrabi",
  ]);
});
