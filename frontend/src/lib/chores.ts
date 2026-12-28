/** When a chore is due and whose turn it is. Mirrors custom_components/family_planner/logic/chores.py. */
import type { Chore, ChoreRepeat, Completion, Reward, TimeOfDay } from "../shared/types.ts";
import { addDays, daysBetween, isoDate, isoWeekday, parseIsoDate } from "./dates.ts";

export const CHORE_EMOJIS = ["🧹", "🧺", "🍽️", "🗑️", "🛏️", "🧽", "🚿", "🪴", "🐕", "🐈", "🛒", "📚", "🧸", "👕", "🦷", "🚗", "♻️", "🪟", "🍳", "📬"];
export const REWARD_EMOJIS = ["🎁", "🍦", "🎬", "🎮", "🍕", "🧸", "📚", "🎡", "🏊", "⚽", "🎨", "🛝", "🍫", "🎟️", "🚲", "🌙"];
export const REPEATS: ChoreRepeat[] = ["none", "daily", "weekly", "monthly"];
export const WEEKDAYS = [1, 2, 3, 4, 5, 6, 7];
export const MAX_STARS = 5;

/** Parts of the day in order; chores without one come last ("any time") */
export const TIMES_OF_DAY: { id: TimeOfDay; emoji: string }[] = [
  { id: "morning", emoji: "☀️" },
  { id: "midday", emoji: "🌤️" },
  { id: "evening", emoji: "🌙" },
];

const timeRank = (chore: Chore): number => {
  const i = TIMES_OF_DAY.findIndex((x) => x.id === chore.time_of_day);
  return i === -1 ? TIMES_OF_DAY.length : i;
};

export const timeEmoji = (id: TimeOfDay | null): string | null => TIMES_OF_DAY.find((x) => x.id === id)?.emoji ?? null;

const lastDayOfMonth = (d: Date): number => new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();

/** Is the chore due on this date? One-offs only on their own date. */
export function isDueOn(chore: Chore, date: string): boolean {
  if (date < chore.start_date) return false;
  if (chore.repeat === "none") return date === chore.start_date;
  if (chore.repeat === "daily") return true;
  const d = parseIsoDate(date);
  if (chore.repeat === "weekly") return chore.weekdays.includes(isoWeekday(d));
  if (chore.repeat === "monthly") {
    const day = parseIsoDate(chore.start_date).getDate();
    return d.getDate() === Math.min(day, lastDayOfMonth(d));
  }
  return false;
}

/** How many occurrences lie before this date – whose turn it is in a rotation. */
export function occurrenceIndex(chore: Chore, date: string): number {
  const start = parseIsoDate(chore.start_date);
  const d = parseIsoDate(date);
  if (chore.repeat === "daily") return daysBetween(start, d);
  if (chore.repeat === "monthly") return (d.getFullYear() - start.getFullYear()) * 12 + d.getMonth() - start.getMonth();
  if (chore.repeat === "weekly") {
    const days = daysBetween(start, d);
    const weeks = Math.floor(days / 7);
    let count = weeks * chore.weekdays.length;
    for (let i = weeks * 7; i < days; i++) if (chore.weekdays.includes(isoWeekday(addDays(start, i)))) count++;
    return count;
  }
  return 0;
}

/** Member responsible for an occurrence, or null = anyone in the family. */
export function assigneeFor(chore: Chore, date: string, memberIds: Set<string>): string | null {
  // Moved to someone else for this one day ("" = whoever has time)
  const moved = chore.moved?.[date];
  if (moved !== undefined) return memberIds.has(moved) ? moved : null;
  const rotation = chore.rotation.filter((id) => memberIds.has(id));
  if (rotation.length > 0) return rotation[occurrenceIndex(chore, date) % rotation.length];
  return chore.assignee_id && memberIds.has(chore.assignee_id) ? chore.assignee_id : null;
}

export interface ChoreOccurrence {
  key: string;
  chore: Chore;
  date: string;
  overdue: boolean;
  assigneeId: string | null;
  completion: Completion | null;
}

/** All occurrences on one date, plus (for today) one-off chores that are still open from earlier. */
export function occurrencesOn(
  date: string,
  chores: Chore[],
  completions: Completion[],
  memberIds: Set<string>,
  includeOverdue = false
): ChoreOccurrence[] {
  const done = new Map(completions.map((c) => [c.key, c]));
  const result: ChoreOccurrence[] = [];
  for (const chore of chores) {
    const overdue =
      includeOverdue && chore.repeat === "none" && chore.start_date < date && !done.has(`${chore.id}|${chore.start_date}`);
    if (!overdue && !isDueOn(chore, date)) continue;
    const dueDate = overdue ? chore.start_date : date;
    const key = `${chore.id}|${dueDate}`;
    result.push({ key, chore, date: dueDate, overdue, assigneeId: assigneeFor(chore, dueDate, memberIds), completion: done.get(key) ?? null });
  }
  // Overdue on top, then by part of the day, then alphabetically
  return result.sort(
    (a, b) => Number(b.overdue) - Number(a.overdue) || timeRank(a.chore) - timeRank(b.chore) || a.chore.title.localeCompare(b.chore.title)
  );
}

/** Stars per member for completions in [from, to] */
export function starsByMember(completions: Completion[], from: string, to: string): Map<string, number> {
  const stars = new Map<string, number>();
  for (const c of completions) {
    if (c.due_date < from || c.due_date > to || !c.completed_by) continue;
    stars.set(c.completed_by, (stars.get(c.completed_by) ?? 0) + c.stars);
  }
  return stars;
}

/** Saved-up stars: carried over + earned − redeemed. Mirrors PlannerStore.balance in the backend. */
export function balanceOf(memberId: string, carry: Record<string, number>, completions: Completion[], rewards: Reward[]): number {
  const earned = (carry[memberId] ?? 0) + completions.reduce((n, c) => n + (c.completed_by === memberId ? c.stars : 0), 0);
  const spent = rewards.reduce((n, r) => n + (r.member_id === memberId && r.redeemed_at ? r.cost : 0), 0);
  return earned - spent;
}

type T = (key: string, vars?: Record<string, string | number>) => string;

/** "Jeden Tag", "Mo, Do", "Montag bis Freitag", "Jeden Monat am 15.", "Einmalig am Di, 8.12." */
export function describeRepeat(chore: Chore, t: T, language: string): string {
  const start = parseIsoDate(chore.start_date);
  if (chore.repeat === "daily") return t("chores.repeat.desc.daily");
  if (chore.repeat === "monthly") return t("chores.repeat.desc.monthly", { day: start.getDate() });
  if (chore.repeat === "weekly") {
    const days = [...chore.weekdays].sort();
    if (days.length === 7) return t("chores.repeat.desc.daily");
    if (days.join() === "1,2,3,4,5") return t("chores.repeat.desc.workdays");
    return t("chores.repeat.desc.weekly", { days: days.map((d) => weekdayShort(d, language)).join(", ") });
  }
  const date = new Intl.DateTimeFormat(language, { weekday: "short", day: "numeric", month: "numeric" }).format(start);
  return t("chores.repeat.desc.once", { date });
}

/** 2024-01-01 was a Monday */
export const weekdayShort = (iso: number, language: string): string =>
  new Intl.DateTimeFormat(language, { weekday: "short" }).format(new Date(2024, 0, iso));

export const today = (): string => isoDate(new Date());

/** [1,2,3,4,5] → "Mo–Fr"; [1,3] → "Mo, Mi" */
export function describeWeekdays(days: number[], language: string): string {
  const sorted = [...new Set(days)].sort();
  const run = sorted.length > 2 && sorted.every((d, i) => i === 0 || d === sorted[i - 1] + 1);
  if (run) return `${weekdayShort(sorted[0], language)}–${weekdayShort(sorted[sorted.length - 1], language)}`;
  return sorted.map((d) => weekdayShort(d, language)).join(", ");
}
