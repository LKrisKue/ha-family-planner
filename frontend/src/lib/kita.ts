/** Days the children have lunch in the Kita – and the days it is closed. */
import type { LunchAway } from "../shared/types.ts";
import { isoWeekday } from "./dates.ts";
import { onDay, type Occurrence } from "./events.ts";

// 25 hours: a day with the clock change still counts as one day
const ONE_DAY = 25 * 3600e3;

export const NO_LUNCH_AWAY: LunchAway = { weekdays: [], closed_words: ["Kita geschlossen"] };

/** Why the Kita is closed that day: a public holiday, or an event like "Kita geschlossen" */
export function closedReason(day: Date, events: Occurrence[], settings: LunchAway): string | null {
  const words = settings.closed_words.map((w) => w.toLowerCase()).filter(Boolean);
  const today = events.filter((o) => onDay(o, day));
  const closure = today.find((o) => words.some((w) => o.title.toLowerCase().includes(w)));
  if (closure) return closure.title;
  // Public holidays are single days; multi-day entries of a holiday calendar are school holidays,
  // when the Kita is usually open
  return today.find((o) => o.holiday && o.end.getTime() - o.start.getTime() <= ONE_DAY)?.title ?? null;
}

export interface LunchDay {
  /** Lunch is eaten in the Kita: nothing to plan */
  away: boolean;
  /** A Kita day, but closed: lunch at home (holiday or closure) */
  closed: string | null;
}

export function lunchDay(day: Date, events: Occurrence[], settings: LunchAway = NO_LUNCH_AWAY): LunchDay {
  if (!settings.weekdays.includes(isoWeekday(day))) return { away: false, closed: null };
  const closed = closedReason(day, events, settings);
  return { away: !closed, closed };
}
