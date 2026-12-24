/** Date helpers. Always local time – a date string never goes through UTC. */

export function isoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function parseIsoDate(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(d: Date, n: number): Date {
  const next = new Date(d);
  next.setDate(next.getDate() + n);
  return next;
}

export function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

/** Monday of the week that contains d */
export function startOfWeek(d: Date): Date {
  return startOfDay(addDays(d, -((d.getDay() + 6) % 7)));
}

export const startOfMonth = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), 1);

/** "2026-12-24T17:00:00+01:00" in local time for a stored event */
export function localIso(d: Date): string {
  const offset = -d.getTimezoneOffset();
  const sign = offset >= 0 ? "+" : "-";
  const hh = String(Math.floor(Math.abs(offset) / 60)).padStart(2, "0");
  const mm = String(Math.abs(offset) % 60).padStart(2, "0");
  const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:00`;
  return `${isoDate(d)}T${time}${sign}${hh}:${mm}`;
}

export const toTimeInput = (d: Date): string =>
  `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;

export function fromInputs(date: string, time: string): Date {
  const [h, m] = (time || "00:00").split(":").map(Number);
  const d = parseIsoDate(date);
  d.setHours(h, m, 0, 0);
  return d;
}

/** ISO weekday: Monday 1 … Sunday 7 */
export const isoWeekday = (d: Date): number => d.getDay() || 7;

/** Whole days from a to b (DST-safe) */
export function daysBetween(a: Date, b: Date): number {
  const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((ub - ua) / 86400000);
}
