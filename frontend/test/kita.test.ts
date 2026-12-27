import assert from "node:assert/strict";
import { test } from "node:test";
import { lunchDay } from "../src/lib/kita.ts";
import type { Occurrence } from "../src/lib/events.ts";

const allDay = (title: string, date: string, holiday = false) =>
  ({ title, start: new Date(`${date}T00:00:00`), end: new Date(`${date}T24:00:00`), holiday, allDay: true, memberIds: [] }) as unknown as Occurrence;

const settings = { weekdays: [1, 2, 3, 4, 5], closed_words: ["Kita geschlossen"] };

test("weekdays are Kita days unless a holiday or a closure day", () => {
  const events = [allDay("Neujahr", "2027-01-01", true), allDay("Kita geschlossen (Teamtag)", "2027-01-05")];
  assert.deepEqual(lunchDay(new Date(2027, 0, 4), events, settings), { away: true, closed: null });
  assert.deepEqual(lunchDay(new Date(2027, 0, 1), events, settings), { away: false, closed: "Neujahr" });
  assert.deepEqual(lunchDay(new Date(2027, 0, 5), events, settings), { away: false, closed: "Kita geschlossen (Teamtag)" });
  // School holidays (several days long) don't close the Kita
  const winter = { ...allDay("Winterferien", "2027-02-01", true), end: new Date("2027-02-06T00:00:00") } as Occurrence;
  assert.deepEqual(lunchDay(new Date(2027, 1, 2), [winter], settings), { away: true, closed: null });
  // Saturday: not a Kita day at all
  assert.deepEqual(lunchDay(new Date(2027, 0, 2), events, settings), { away: false, closed: null });
  // Not set up: every lunch is planned as before
  assert.deepEqual(lunchDay(new Date(2027, 0, 4), events), { away: false, closed: null });
});
