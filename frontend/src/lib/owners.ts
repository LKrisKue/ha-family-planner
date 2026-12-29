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

/** What a calendar is used for: a person's id, or "family", "holidays", "off" */
export type CalendarRole = Owner | "off";

/**
 * What a to-do list is used for: "off", "shopping" (synced with the shopping list),
 * "r:<member id>" / "r:family" (reminders on the start page), "c:<member id>" (chores go there)
 */
export type ListRole = string;

export function calendarRole(entityId: string, current: Assignments): CalendarRole {
  const setting = current.calendars.find((c) => c.entity_id === entityId);
  return setting ? calendarOwner(setting) : "off";
}

export function setCalendarRole(current: Assignments, entityId: string, role: CalendarRole): Assignments {
  const calendars = current.calendars.filter((c) => c.entity_id !== entityId);
  if (role !== "off") {
    const memberId = role === "family" || role === "holidays" ? null : role;
    const at = current.calendars.findIndex((c) => c.entity_id === entityId);
    const row = { entity_id: entityId, member_id: memberId, holidays: role === "holidays" };
    calendars.splice(at < 0 ? calendars.length : at, 0, row); // keeps the order
  }
  return { ...current, calendars };
}

export function listRole(entityId: string, current: Assignments, shopping: string | null): ListRole {
  if (shopping === entityId) return "shopping";
  const chores = current.chores.find((c) => c.entity_id === entityId);
  if (chores) return `c:${chores.member_id}`;
  const reminders = current.reminders.find((l) => l.entity_id === entityId);
  if (reminders) return `r:${reminders.member_id ?? "family"}`;
  return "off";
}

/** The assignments with the list in its new role; a person has one chore list */
export function setListRole(current: Assignments, entityId: string, role: ListRole): Assignments {
  const reminders = current.reminders.filter((l) => l.entity_id !== entityId);
  let chores = current.chores.filter((c) => c.entity_id !== entityId);
  if (role.startsWith("r:")) {
    const who = role.slice(2);
    reminders.push({ entity_id: entityId, member_id: who === "family" ? null : who });
  } else if (role.startsWith("c:")) {
    const who = role.slice(2);
    chores = [...chores.filter((c) => c.member_id !== who), { member_id: who, entity_id: entityId }];
  }
  return { ...current, reminders, chores };
}

/** The role a proposal stands for */
export function proposalRole(p: Proposal): string {
  if (p.kind === "calendar") return p.owner;
  return p.kind === "chores" ? `c:${p.owner}` : `r:${p.owner === "holidays" ? "family" : p.owner}`;
}

export interface Source {
  /** stable key to group by */
  key: string;
  kind: "icloud" | "caldav" | "bring" | "ha";
  account: string | null;
}

/** Where a calendar or list comes from: an iCloud account, Bring!, or Home Assistant itself */
export function sourceOf(name: string, integration: string | null | undefined): Source {
  const account = accountOf(name);
  if (account) {
    const icloud = /@(icloud|me|mac)\.com$/.test(account);
    return { key: `account:${account}`, kind: icloud ? "icloud" : "caldav", account };
  }
  if (integration === "bring") return { key: "bring", kind: "bring", account: null };
  return { key: "ha", kind: "ha", account: null };
}

const SOURCE_ORDER = { icloud: 0, caldav: 1, bring: 2, ha: 3 };

/** Entities grouped by source: accounts first, then Bring!, then Home Assistant */
export function groupBySource<T extends NamedEntity & { integration?: string | null }>(entities: T[]): { source: Source; items: T[] }[] {
  const groups = new Map<string, { source: Source; items: T[] }>();
  for (const e of entities) {
    const source = sourceOf(e.name, e.integration);
    if (!groups.has(source.key)) groups.set(source.key, { source, items: [] });
    groups.get(source.key)!.items.push(e);
  }
  return [...groups.values()].sort(
    (a, b) => SOURCE_ORDER[a.source.kind] - SOURCE_ORDER[b.source.kind] || (a.source.account ?? "").localeCompare(b.source.account ?? "")
  );
}
