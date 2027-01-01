/** Reminders (items of to-do lists such as iOS reminders): when they are due, grouped for a list */
import type { Translate } from "../shared/i18n.ts";
import type { TodoItem } from "../shared/types.ts";
import { addDays, startOfDay } from "./dates.ts";

export type DueGroup = "overdue" | "today" | "tomorrow" | "week" | "later" | "none";
export const DUE_GROUPS: DueGroup[] = ["overdue", "today", "tomorrow", "week", "later", "none"];

const moment = (due: string): Date => (due.length === 10 ? new Date(`${due}T00:00:00`) : new Date(due));

export function dueGroup(due: string | null | undefined, now: Date): DueGroup {
  if (!due) return "none";
  const at = moment(due);
  const day = startOfDay(at);
  const today = startOfDay(now);
  const overdue = due.length === 10 ? day < today : at < now;
  if (overdue) return "overdue";
  if (+day === +today) return "today";
  if (+day === +addDays(today, 1)) return "tomorrow";
  if (day < addDays(today, 7)) return "week";
  return "later";
}

/** "überfällig", "heute 18:00", "morgen", "Do, 31.12." */
export function dueLabel(due: string | null | undefined, now: Date, t: Translate, language: string): { text: string; overdue: boolean } | null {
  if (!due) return null;
  const at = moment(due);
  const time = due.length === 10 ? "" : ` ${new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit" }).format(at)}`;
  const group = dueGroup(due, now);
  if (group === "overdue") return { text: t("reminders.overdue"), overdue: true };
  if (group === "today") return { text: `${t("reminders.today")}${time}`, overdue: false };
  if (group === "tomorrow") return { text: `${t("reminders.tomorrow")}${time}`, overdue: false };
  return { text: `${new Intl.DateTimeFormat(language, { weekday: "short", day: "numeric", month: "numeric" }).format(at)}${time}`, overdue: false };
}

/** Items grouped by when they are due, in order; empty groups left out */
export function groupByDue<T extends { item: TodoItem }>(entries: T[], now: Date): { group: DueGroup; entries: T[] }[] {
  return DUE_GROUPS.map((group) => ({ group, entries: entries.filter((e) => dueGroup(e.item.due, now) === group) })).filter((g) => g.entries.length);
}

/** Service data for todo.add_item / update_item: a day or a day with time */
export function dueFields(day: string, time: string): Record<string, string> {
  if (!day) return {};
  return time ? { due_datetime: `${day} ${time}:00` } : { due_date: day };
}
