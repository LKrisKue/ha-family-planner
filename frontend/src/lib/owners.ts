/**
 * Who a Home Assistant calendar or to-do list belongs to, guessed from its name.
 *
 * iCloud (CalDAV) names every calendar and list "<account> <name>", e.g.
 * "name@example.com Paul" or "name@example.com Erinnerungen". A person's or the
 * family's name in the list's own name decides; otherwise the account's owner.
 */
import type { CalendarSetting, Member, ReminderList } from "../shared/types.ts";

export const HOLIDAY_WORDS = ["feiertag", "holiday", "ferien"];
const SHOPPING_WORDS = ["einkauf", "einkäufe", "shopping", "grocer"];
const CHORE_WORDS = ["aufgab", "task", "chore"];

/** "family" = for everyone, "holidays" = a calendar of public or school holidays */
export type Owner = string | "family" | "holidays";

const ACCOUNT = /^(\S+@\S+)\s+/;

/** "name@example.com Erinnerungen" → "Erinnerungen": the account only gets in the way */
export function shortName(name: string): string {
  return name.replace(ACCOUNT, "").trim() || name;
}

/** "name@example.com Erinnerungen" → "name@example.com" */
export function accountOf(name: string): string | null {
  return ACCOUNT.exec(name)?.[1].toLowerCase() ?? null;
}

const words = (text: string): string[] => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** The member whose (first) name is one of the words */
function memberIn(tokens: string[], members: Member[]): Member | undefined {
  return members.find((m) => {
    const first = words(m.name)[0];
    return !!first && tokens.includes(first);
  });
}

/** The member the iCloud account belongs to: their name is part of the address */
export function accountOwner(name: string, members: Member[]): Member | undefined {
  const account = accountOf(name);
  return account ? memberIn(words(account.split("@")[0]), members) : undefined;
}

const isFamilyWord = (token: string) => token.startsWith("famil");

export function suggestOwner(name: string, members: Member[], options: { calendar?: boolean } = {}): Owner | null {
  const short = shortName(name);
  const lower = short.toLowerCase();
  const tokens = words(short);
  if (options.calendar && HOLIDAY_WORDS.some((w) => lower.includes(w))) return "holidays";
  const member = memberIn(tokens, members);
  if (member) return member.id;
  if (tokens.some(isFamilyWord)) return "family";
  return accountOwner(name, members)?.id ?? null;
}

export const looksLikeShopping = (name: string) => SHOPPING_WORDS.some((w) => shortName(name).toLowerCase().includes(w));

/** A list meant for the planner's chores, like "Familienaufgaben" */
export function looksLikeChoreList(name: string): boolean {
  const tokens = words(shortName(name));
  return tokens.some((t) => CHORE_WORDS.some((w) => t.includes(w))) && tokens.some(isFamilyWord);
}

export interface NamedEntity {
  entity_id: string;
  name: string;
}

export interface Assignments {
  calendars: CalendarSetting[];
  reminders: ReminderList[];
  chores: { member_id: string; entity_id: string }[];
}

export interface Proposal {
  kind: "calendar" | "reminders" | "chores";
  entity_id: string;
  name: string;
  owner: Owner;
}

/**
 * Suggestions for calendars and lists that are not used anywhere yet.
 * `lists` must already leave out the shopping list's partner (Bring!).
 */
export function proposals(calendars: NamedEntity[], lists: NamedEntity[], current: Assignments, members: Member[]): Proposal[] {
  const out: Proposal[] = [];
  const shown = new Set(current.calendars.map((c) => c.entity_id));
  for (const c of calendars) {
    if (shown.has(c.entity_id)) continue;
    const owner = suggestOwner(c.name, members, { calendar: true });
    if (owner) out.push({ kind: "calendar", entity_id: c.entity_id, name: c.name, owner });
  }
  const used = new Set([...current.reminders.map((l) => l.entity_id), ...current.chores.map((l) => l.entity_id)]);
  const withChoreList = new Set(current.chores.map((l) => l.member_id));
  for (const l of lists) {
    if (used.has(l.entity_id) || looksLikeShopping(l.name)) continue;
    if (looksLikeChoreList(l.name)) {
      // Into the account owner's chore list – adults with their own iCloud account
      const owner = accountOwner(l.name, members);
      if (owner && !withChoreList.has(owner.id)) {
        withChoreList.add(owner.id);
        out.push({ kind: "chores", entity_id: l.entity_id, name: l.name, owner: owner.id });
      }
      continue;
    }
    const owner = suggestOwner(l.name, members);
    if (owner) out.push({ kind: "reminders", entity_id: l.entity_id, name: l.name, owner });
  }
  return out;
}

/** The assignments with the accepted proposals added */
export function applyProposals(current: Assignments, accepted: Proposal[]): Assignments {
  const next: Assignments = { calendars: [...current.calendars], reminders: [...current.reminders], chores: [...current.chores] };
  for (const p of accepted) {
    const memberId = p.owner === "family" || p.owner === "holidays" ? null : p.owner;
    if (p.kind === "calendar") next.calendars.push({ entity_id: p.entity_id, member_id: memberId, holidays: p.owner === "holidays" });
    else if (p.kind === "reminders") next.reminders.push({ entity_id: p.entity_id, member_id: memberId });
    else if (memberId) next.chores = [...next.chores.filter((c) => c.member_id !== memberId), { member_id: memberId, entity_id: p.entity_id }];
  }
  return next;
}

/** Who a calendar belongs to, as the settings show it */
export function calendarOwner(setting: CalendarSetting): Owner {
  return setting.holidays ? "holidays" : setting.member_id ?? "family";
}

/**
 * The assignments after editing one owner's sheet: `calendars` and `reminders` are
 * the entity ids now ticked for this owner (for the family: `holidays` marks holiday
 * calendars), `chores` the person's chore list. Others keep what they had, except
 * what was moved over to this owner.
 */
export function assignTo(
  current: Assignments,
  owner: string | "family",
  chosen: { calendars: string[]; holidays?: string[]; reminders: string[]; chores?: string | null }
): Assignments {
  const memberId = owner === "family" ? null : owner;
  const mine = (id: string | null, holidays = false) => (owner === "family" ? id === null || holidays : id === owner && !holidays);
  const calendarIds = new Set(chosen.calendars);
  const holidays = new Set(chosen.holidays ?? []);
  const calendars = current.calendars.filter((c) => !calendarIds.has(c.entity_id) && !mine(c.member_id, c.holidays));
  for (const id of chosen.calendars) calendars.push({ entity_id: id, member_id: memberId, holidays: owner === "family" && holidays.has(id) });
  const reminderIds = new Set(chosen.reminders);
  const reminders = current.reminders.filter((l) => !reminderIds.has(l.entity_id) && !mine(l.member_id));
  for (const id of chosen.reminders) reminders.push({ entity_id: id, member_id: memberId });
  let chores = current.chores;
  if (memberId && chosen.chores !== undefined) {
    chores = chores.filter((c) => c.member_id !== memberId);
    if (chosen.chores) chores.push({ member_id: memberId, entity_id: chosen.chores });
  }
  return { calendars, reminders, chores };
}
