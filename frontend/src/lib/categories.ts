/** Categories of own events, their pictures, and events that overlap */
import type { Occurrence } from "./events.ts";

export const EVENT_CATEGORIES = ["school", "sport", "music", "doctor", "work", "leisure", "family"] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export const CATEGORY_EMOJI: Record<EventCategory, string> = {
  school: "🎒",
  sport: "⚽",
  music: "🎵",
  doctor: "🩺",
  work: "💼",
  leisure: "🎈",
  family: "🏡",
};

export const REMIND_MINUTES = [5, 10, 15, 30, 60, 120, 1440] as const;

export const categoryEmoji = (category: string | null | undefined): string =>
  category && category in CATEGORY_EMOJI ? CATEGORY_EMOJI[category as EventCategory] : "";

/** Filter key of an occurrence: its category, or "none" (also every event of other calendars) */
export const categoryKey = (o: Pick<Occurrence, "own" | "category">): string => (o.own && o.category ? o.category : "none");

/** Longer events (a visit over several days) are background, not a clash */
const MAX_CLASH_MS = 12 * 3600000;

/** Keys of the timed occurrences that overlap another one; touching ends don't count */
export function overlapKeys(items: Pick<Occurrence, "key" | "allDay" | "start" | "end" | "holiday">[]): Set<string> {
  const timed = items.filter((o) => !o.allDay && !o.holiday && o.end.getTime() - o.start.getTime() < MAX_CLASH_MS);
  const result = new Set<string>();
  for (let i = 0; i < timed.length; i++) {
    for (let j = i + 1; j < timed.length; j++) {
      const a = timed[i];
      const b = timed[j];
      if (a.start < b.end && b.start < a.end) {
        result.add(a.key);
        result.add(b.key);
      }
    }
  }
  return result;
}
