/** Next birthday, age and how many days are left. Mirrors logic/birthdays.py. */
import type { Birthday } from "../shared/types.ts";
import { daysBetween, startOfDay } from "./dates.ts";

const inYear = (year: number, month: number, day: number): Date => {
  const d = new Date(year, month - 1, day);
  // Feb 29 in a common year → Feb 28
  return d.getMonth() === month - 1 ? d : new Date(year, 1, 28);
};

export interface NextBirthday {
  birthday: Birthday;
  date: Date;
  /** Age reached that day; null when the year is unknown */
  age: number | null;
  days: number;
}

export function nextBirthday(b: Birthday, from = new Date()): NextBirthday {
  const today = startOfDay(from);
  let date = inYear(today.getFullYear(), b.month, b.day);
  if (date < today) date = inYear(today.getFullYear() + 1, b.month, b.day);
  return { birthday: b, date, age: b.year ? date.getFullYear() - b.year : null, days: daysBetween(today, date) };
}

export const upcoming = (list: Birthday[], from = new Date()): NextBirthday[] =>
  list.map((b) => nextBirthday(b, from)).sort((a, z) => a.days - z.days || a.birthday.name.localeCompare(z.birthday.name));

/** For the date field: "1958-07-02"; year unknown → a leap year so Feb 29 stays possible */
export const dateInputValue = (b: Birthday): string =>
  `${b.year ?? 2000}-${String(b.month).padStart(2, "0")}-${String(b.day).padStart(2, "0")}`;

export const birthdayValue = (input: string, yearKnown: boolean): string => (yearKnown ? input : `--${input.slice(5)}`);


/** The nickname when there is one, else the name */
export const displayName = (b: Birthday): string => b.nickname || b.name;
