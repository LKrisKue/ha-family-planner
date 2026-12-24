/** Kita-Boxen: reading a plan workbook and finding what goes into which box on a day. */
import type { LunchboxItem, LunchboxPlan } from "../shared/types.ts";
import { addDays, daysBetween, isoDate, isoWeekday, parseIsoDate, startOfWeek } from "./dates.ts";
import type { Sheet } from "./xlsx.ts";

const WEEKDAY_NAMES: Record<string, number> = {
  montag: 1, mo: 1, monday: 1, dienstag: 2, di: 2, tuesday: 2, mittwoch: 3, mi: 3, wednesday: 3,
  donnerstag: 4, do: 4, thursday: 4, freitag: 5, fr: 5, friday: 5, samstag: 6, sa: 6, saturday: 6,
  sonntag: 7, so: 7, sunday: 7,
};
const MONTHS = ["januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"];

const clean = (s: unknown): string => String(s ?? "").trim();
export const splitLines = (s: string): string[] =>
  clean(s)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

/** "Für ca. Oktober bis April …" → { from: 10, to: 4 } */
function seasonFrom(text: string): { from: number; to: number } | null {
  const found = [...text.toLowerCase().matchAll(new RegExp(`\\b(${MONTHS.join("|")})\\b`, "g"))].map((m) => MONTHS.indexOf(m[1]) + 1);
  return found.length >= 2 ? { from: found[0], to: found[1] } : null;
}

export interface ParsedEntry {
  week: number;
  weekday: number;
  box: string;
  boxOrder: number;
  kid: string | null;
  items: string[];
}

export interface ParsedPlan {
  name: string;
  fromMonth: number | null;
  toMonth: number | null;
  cycleWeeks: number;
  notes: string;
  entries: ParsedEntry[];
}

export interface ParsedWorkbook {
  plans: ParsedPlan[];
  notes: string;
  kids: string[];
}

/**
 * Recognised layout per sheet: a title row, optional note rows, then blocks
 *   "Woche N" / header row with "Box", "Kind", weekday names / rows: box (may be merged), child, cells.
 * Sheets without week blocks (packing rules, tips) become notes.
 */
export function parseLunchboxWorkbook(sheets: Sheet[]): ParsedWorkbook {
  const plans: ParsedPlan[] = [];
  const notes: string[] = [];
  const kids = new Set<string>();

  for (const sheet of sheets) {
    const rows = sheet.rows.map((r) => r.map(clean));
    const weekRows = rows
      .map((r, i) => ({ i, m: (r[0] ?? "").match(/^Woche\s+(\d+)/i) }))
      .filter((x): x is { i: number; m: RegExpMatchArray } => x.m !== null);

    if (weekRows.length === 0) {
      const lines = rows.filter((r) => r.some(Boolean)).map((r) => r.filter(Boolean).join(" – "));
      if (lines.length) notes.push(lines.join("\n"));
      continue;
    }

    const title = rows[0]?.[0] || sheet.name;
    const intro = rows.slice(1, weekRows[0].i).map((r) => r[0]).filter(Boolean);
    const season = seasonFrom(intro.join(" "));
    const entries: ParsedEntry[] = [];
    const boxOrder: string[] = [];

    for (const { i, m } of weekRows) {
      const week = Number(m[1]);
      const header = rows[i + 1] ?? [];
      const dayColumns = header
        .map((h, c) => ({ c, day: WEEKDAY_NAMES[h.toLowerCase()] }))
        .filter((x) => x.day);
      const kidColumn = header.findIndex((h) => /^(kind|name|wer)$/i.test(h));
      let box = "";
      for (let r = i + 2; r < rows.length; r++) {
        const row = rows[r] ?? [];
        if (!row.some(Boolean) || /^Woche\s+\d+/i.test(row[0] ?? "")) break;
        // Merged cells: the box name only stands in the first row
        if (row[0]) box = row[0];
        if (!box) continue;
        if (!boxOrder.includes(box)) boxOrder.push(box);
        const kid = kidColumn >= 0 ? row[kidColumn] : "";
        if (kid) kids.add(kid);
        for (const { c, day } of dayColumns) {
          const items = splitLines(row[c] ?? "");
          if (items.length) entries.push({ week, weekday: day, box, boxOrder: boxOrder.indexOf(box), kid: kid || null, items });
        }
      }
    }

    plans.push({
      // "Kita-Boxen Herbst/Winter – Anna & Ben" → "Herbst/Winter"
      name:
        title
          .replace(/\s+[–-]\s+.*$/, "")
          .replace(/^(kita-?boxen|brotdosen|lunchbox(en)?)\s+/i, "")
          .trim()
          .slice(0, 80) || sheet.name,
      fromMonth: season?.from ?? null,
      toMonth: season?.to ?? null,
      cycleWeeks: Math.min(8, Math.max(...entries.map((e) => e.week), 1)),
      notes: intro.join("\n"),
      entries,
    });
  }
  return { plans, notes: notes.join("\n\n"), kids: [...kids] };
}

// ─── Using a plan ────────────────────────────────────────────────────────────

const inSeason = (plan: LunchboxPlan, month: number): boolean => {
  if (plan.from_month == null || plan.to_month == null) return true;
  return plan.from_month <= plan.to_month
    ? month >= plan.from_month && month <= plan.to_month
    : month >= plan.from_month || month <= plan.to_month;
};

/** The plan that applies on a date: the season plan for that month, else an all-year plan */
export function planFor(plans: LunchboxPlan[], date: Date): LunchboxPlan | null {
  const month = date.getMonth() + 1;
  return plans.find((p) => p.from_month != null && inSeason(p, month)) ?? plans.find((p) => p.from_month == null) ?? null;
}

/** Which week of the rhythm a date falls into (1 … cycle_weeks) */
export function cycleWeek(plan: LunchboxPlan, date: Date): number {
  const weeks = Math.floor(daysBetween(startOfWeek(parseIsoDate(plan.cycle_start)), startOfWeek(date)) / 7);
  return (((weeks % plan.cycle_weeks) + plan.cycle_weeks) % plan.cycle_weeks) + 1;
}

/** New start so that the week containing `date` becomes week `week` */
export const cycleStartFor = (date: Date, week: number): string => isoDate(addDays(startOfWeek(date), -7 * (week - 1)));

export interface BoxOfDay {
  box: string;
  boxOrder: number;
  rows: LunchboxItem[];
}

/** The boxes of one day in box order */
export function boxesOn(plan: LunchboxPlan | null, items: LunchboxItem[], date: Date): BoxOfDay[] {
  if (!plan) return [];
  const week = cycleWeek(plan, date);
  const weekday = isoWeekday(date);
  const day = items.filter((i) => i.plan_id === plan.id && i.week === week && i.weekday === weekday).sort((a, b) => a.box_order - b.box_order);
  const boxes = [...new Set(day.map((i) => i.box))];
  return boxes.map((box) => {
    const rows = day.filter((i) => i.box === box);
    return { box, boxOrder: rows[0].box_order, rows };
  });
}

/** All box names of a plan in order (for adding an item to an empty day) */
export function boxNames(plan: LunchboxPlan, items: LunchboxItem[]): { box: string; boxOrder: number }[] {
  const seen = new Map<string, number>();
  for (const i of items) if (i.plan_id === plan.id && !seen.has(i.box)) seen.set(i.box, i.box_order);
  return [...seen].map(([box, boxOrder]) => ({ box, boxOrder })).sort((a, b) => a.boxOrder - b.boxOrder);
}

/** The day to pack for: in the afternoon and evening it's the next weekday */
export function packingDay(now = new Date()): Date {
  let d = new Date(now);
  d.setHours(0, 0, 0, 0);
  if (now.getHours() >= 13) d = addDays(d, 1);
  while (isoWeekday(d) > 5) d = addDays(d, 1);
  return d;
}

export interface MergedRow {
  key: string;
  items: string[];
  rows: LunchboxItem[];
}

/** Rows for the same box with identical contents are shown once, with all the children's avatars */
export function mergeRows(rows: LunchboxItem[]): MergedRow[] {
  const groups: MergedRow[] = [];
  for (const row of rows) {
    const key = row.items.join("\n");
    const group = groups.find((g) => g.key === key);
    if (group) group.rows.push(row);
    else groups.push({ key, items: row.items, rows: [row] });
  }
  return groups;
}

/** "Mandarine ★" → { text: "Mandarine", isNew: true } */
export const itemParts = (item: string): { text: string; isNew: boolean } => ({
  text: item.replace(/\s*★\s*/g, " ").trim(),
  isNew: item.includes("★"),
});

/** "Apfelspalten" → Apfel, "Bananenstücke" → Banane, "Kohlrabi-Sticks" → Kohlrabi: how it's cut isn't bought */
const CUT = /(?:-|(?<=e)n)?(?:spalten|würfel|stücke|sticks|streifen|scheiben)$/i;

/**
 * Items of the boxes → things to buy: "½ Brot mit Wurst" → Brot, Wurst;
 * "Müsli (Haferflocken + Cornflakes)" → Haferflocken, Cornflakes; "Topping-Förmchen: Apfelwürfel" → Apfel
 */
export function shoppingCandidates(itemLists: string[][]): string[] {
  const names = new Map<string, string>();
  const add = (raw: string) => {
    const name = raw.replace(/^gefr\.\s*/i, "gefriergetr. ").replace(CUT, "").trim();
    if (name.length > 1 && !names.has(name.toLowerCase())) names.set(name.toLowerCase(), name);
  };
  for (const raw of itemLists.flat()) {
    const text = itemParts(raw)
      .text.replace(/^topping-förmchen:\s*/i, "")
      .replace(/\((?:geviertelt|z\. ?B\.[^)]*)\)/gi, "")
      .replace(/^[½¼¾\d\s]+/, "")
      .replace(/^(?:mit|kleine?n?)\s+/i, "")
      .trim();
    const mix = text.match(/^.+?\(([^)]*\+[^)]*)\)$/);
    if (mix) {
      mix[1].split("+").forEach(add);
      continue;
    }
    text.split(/\s+mit\s+|\s*\+\s*/i).forEach(add);
  }
  return [...names.values()];
}
