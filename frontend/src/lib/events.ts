/** Occurrences from Home Assistant's calendars in one shape, and how to group and label them. */
import type { Translate } from "../shared/i18n.ts";
import { addDays, isoDate, parseIsoDate, startOfDay } from "./dates.ts";

const DAY_MS = 86400000;

/** One event of a Home Assistant calendar as GET /api/calendars/<entity> returns it */
export interface HaCalendarEvent {
  start: { dateTime?: string; date?: string } | string;
  end: { dateTime?: string; date?: string } | string;
  summary: string;
  description?: string | null;
  location?: string | null;
  uid?: string | null;
  recurrence_id?: string | null;
  rrule?: string | null;
}

export interface Occurrence {
  key: string;
  entityId: string;
  /** The planner's own calendar: editable in the panel */
  own: boolean;
  holiday: boolean;
  uid: string | null;
  recurrenceId: string | null;
  rrule: string | null;
  title: string;
  location: string | null;
  description: string | null;
  allDay: boolean;
  start: Date;
  end: Date;
  memberIds: string[];
  /** A birthday from the planner's birthday list (read-only in the calendar) */
  birthday?: boolean;
  /** Own events: category and who brings or picks up */
  category?: string | null;
  responsibleId?: string | null;
}

function moment(value: HaCalendarEvent["start"]): { date: Date; allDay: boolean } {
  const v = typeof value === "string" ? (value.length === 10 ? { date: value } : { dateTime: value }) : value;
  if (v.date) return { date: parseIsoDate(v.date), allDay: true };
  return { date: new Date(v.dateTime ?? ""), allDay: false };
}

export function toOccurrence(
  entityId: string,
  e: HaCalendarEvent,
  options: { own: boolean; holiday: boolean; memberIds: string[]; birthday?: boolean; category?: string | null; responsibleId?: string | null }
): Occurrence {
  const start = moment(e.start);
  const end = moment(e.end);
  return {
    key: `${entityId}|${e.uid ?? e.summary}|${e.recurrence_id ?? ""}|${start.date.getTime()}`,
    entityId,
    own: options.own,
    holiday: options.holiday,
    uid: e.uid ?? null,
    recurrenceId: e.recurrence_id ?? null,
    rrule: e.rrule ?? null,
    title: e.summary,
    location: e.location || null,
    description: e.description || null,
    allDay: start.allDay,
    start: start.date,
    end: end.date,
    memberIds: options.memberIds,
    birthday: options.birthday ?? false,
    category: options.category ?? null,
    responsibleId: options.responsibleId ?? null,
  };
}

/** Holidays first, then other all-day events, then by time */
export const sortOccurrences = (list: Occurrence[]): Occurrence[] =>
  [...list].sort(
    (a, b) =>
      Number(b.holiday) - Number(a.holiday) ||
      Number(b.allDay) - Number(a.allDay) ||
      a.start.getTime() - b.start.getTime() ||
      a.title.localeCompare(b.title)
  );

/** Does an occurrence touch this calendar day? */
export function onDay(o: Occurrence, day: Date): boolean {
  const dayStart = startOfDay(day);
  const dayEnd = addDays(dayStart, 1);
  if (o.start.getTime() === o.end.getTime()) return o.start >= dayStart && o.start < dayEnd;
  return o.start < dayEnd && o.end > dayStart;
}

export interface DayGroup {
  date: string;
  day: Date;
  items: Occurrence[];
}

/** Occurrences by local date (multi-day events appear on each day) */
export function groupByDay(occurrences: Occurrence[], from: Date, days: number): DayGroup[] {
  return Array.from({ length: days }, (_, i) => {
    const day = addDays(startOfDay(from), i);
    return { date: isoDate(day), day, items: sortOccurrences(occurrences.filter((o) => onDay(o, day))) };
  });
}

/** "17:00 – 18:30", "ab 17:00" on the first day of a multi-day event, "Ganztägig" */
export function timeLabel(o: Occurrence, day: Date, t: Translate, language: string): string {
  if (o.allDay) return t("calendar.all_day");
  const fmt = new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit" });
  const endsAtMidnight = o.end.getTime() === startOfDay(o.end).getTime();
  const sameDay = isoDate(o.start) === isoDate(o.end) || (endsAtMidnight && o.end.getTime() - o.start.getTime() <= DAY_MS);
  if (sameDay) return o.end > o.start ? `${fmt.format(o.start)} – ${fmt.format(o.end)}` : fmt.format(o.start);
  if (isoDate(o.start) === isoDate(day)) return t("calendar.from", { time: fmt.format(o.start) });
  if (isoDate(o.end) === isoDate(day)) return t("calendar.until", { time: fmt.format(o.end) });
  return t("calendar.all_day");
}

export const isNow = (o: Occurrence, now: Date): boolean => !o.allDay && o.start <= now && o.end > now;

/** Repetition of own events, read from the rule Home Assistant hands out */
export const REPEATS = ["none", "daily", "weekly", "monthly", "yearly"] as const;
export type Repeat = (typeof REPEATS)[number];
