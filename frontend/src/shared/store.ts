import type { ReactiveElement } from "lit";
import { balanceOf } from "../lib/chores.ts";
import { addDays, startOfDay, startOfWeek } from "../lib/dates.ts";
import { toOccurrence, type HaCalendarEvent, type Occurrence } from "../lib/events.ts";
import type {
  NotifyTargets,
  CalendarSetting,
  Birthday,
  Chore,
  Collection,
  CollectionItem,
  Completion,
  LunchboxItem,
  LunchboxPlan,
  ReminderList,
  Reward,
  SyncTargets,
  TodoItem,
  Family,
  FamilyEvent,
  ImportedRecipe,
  Ingredient,
  PlanEntry,
  Recipe,
  HaUser,
  HomeAssistant,
  Member,
  PlannerEvent,
  Session,
  ShoppingItem,
  Snapshot,
  Suggestion,
} from "./types.ts";

const ACTIVE_KEY = "family_planner.active_member";

const readActive = (): string | null => {
  try {
    return localStorage.getItem(ACTIVE_KEY);
  } catch {
    return null;
  }
};

const writeActive = (id: string): void => {
  try {
    localStorage.setItem(ACTIVE_KEY, id);
  } catch {
    // Private mode or blocked storage: the choice only lasts until reload
  }
};

export const errorText = (e: unknown, fallback: string): string => {
  if (e && typeof e === "object" && "message" in e && typeof e.message === "string" && e.message) return e.message;
  return fallback;
};

type Item = CollectionItem;

/** Events of all shown calendars for one time window */
export interface CalendarWindow {
  from: Date;
  to: Date;
  items: Occurrence[];
  loading: boolean;
  /** Calendars that could not be read */
  failed: string[];
  loadedAt: number;
}

export interface CalendarSource {
  entityId: string;
  name: string;
  memberId: string | null;
  holiday: boolean;
  own: boolean;
}

const CALENDAR_REFRESH_MS = 5 * 60 * 1000;
const MAX_WINDOWS = 12;
const BIRTHDAY_UID = "birthday-";
const windowKey = (from: Date, to: Date): string => `${from.getTime()}|${to.getTime()}`;

export interface EventFields {
  title: string;
  start: string;
  end: string;
  repeat: FamilyEvent["repeat"];
  until: string | null;
  member_ids: string[];
  location: string | null;
  notes: string | null;
  responsible_id?: string | null;
  category?: string | null;
  remind?: number | null;
}

export type Scope = "one" | "future" | "all";


/**
 * All data of the family, kept live through family_planner/subscribe.
 * Elements attach themselves and are redrawn on every change.
 * Writes go to the backend; its echo through the subscription is the truth.
 * Only ticking off items is applied locally first so it feels instant.
 */
export class PlannerStore {
  hass?: HomeAssistant;
  data?: Snapshot;
  session?: Session;
  /** Connection problem (shown instead of the panel) */
  fatal?: string;
  /** Last failed change (shown as a notice, can be dismissed) */
  error?: string;

  calendar?: CalendarWindow;

  private hosts = new Set<ReactiveElement>();
  /** Windows read before, oldest first */
  private windows = new Map<string, CalendarWindow>();
  private calendarFetches = new Map<string, Promise<void>>();
  private calendarGeneration = 0;
  /** Open subscriptions to the reminder lists, and their items as Home Assistant sends them */
  private reminderSubs = new Map<string, Promise<() => void>>();
  private reminderItems = new Map<string, TodoItem[]>();
  private knownChanged = false;
  private unsubscribe?: Promise<() => void>;
  private activeId: string | null = readActive();

  // ─── Wiring ──────────────────────────────────────────────────────────────

  attach(host: ReactiveElement): void {
    this.hosts.add(host);
  }

  detach(host: ReactiveElement): void {
    this.hosts.delete(host);
  }

  private notify(): void {
    for (const host of this.hosts) host.requestUpdate();
  }

  connect(hass: HomeAssistant): void {
    this.hass = hass;
    if (this.unsubscribe) return;
    this.unsubscribe = hass.connection.subscribeMessage<PlannerEvent>((event) => this.handle(event), {
      type: "family_planner/subscribe",
    });
    this.unsubscribe.catch((e: unknown) => {
      this.unsubscribe = undefined;
      this.fatal = errorText(e, "Der Familienplaner ist nicht erreichbar");
      this.notify();
    });
  }

  disconnect(): void {
    const unsubscribe = this.unsubscribe;
    this.unsubscribe = undefined;
    unsubscribe?.then((stop) => stop()).catch(() => {});
    for (const sub of this.reminderSubs.values()) sub.then((stop) => stop()).catch(() => {});
    this.reminderSubs.clear();
  }

  /** Applies a message from the backend. Public for the preview and tests. */
  handle(event: PlannerEvent): void {
    if (event.type === "snapshot") {
      const first = !this.data;
      this.data = event.data;
      this.session = event.session;
      this.fatal = undefined;
      if (first) this.prefetchStart();
      else this.reloadCalendar();
      this.syncReminders();
    } else if (event.type === "session") {
      this.session = event.session;
    } else if (this.data) {
      if (event.collection === "family") {
        this.data = { ...this.data, family: event.item as Family };
        this.syncReminders();
      } else {
        this.data = { ...this.data, [event.collection]: this.apply(event.collection, event) };
      }
      // Own events or the choice of calendars changed: read the window again
      if (event.collection === "events" || event.collection === "family" || event.collection === "birthdays") this.reloadCalendar();
    }
    this.notify();
  }

  private apply(
    collection: Collection,
    event: { op: "upsert"; key: string; item: Item } | { op: "delete"; key: string }
  ): Item[] {
    const list = this.data![collection] as Item[];
    const keyOf = (i: Item) => ("key" in i ? i.key : i.id);
    if (event.op === "delete") return list.filter((i) => keyOf(i) !== event.key);
    const index = list.findIndex((i) => keyOf(i) === event.key);
    if (index === -1) return [...list, event.item];
    const next = [...list];
    next[index] = event.item;
    return next;
  }

  private async call<T = unknown>(command: string, payload: Record<string, unknown> = {}): Promise<T | undefined> {
    if (!this.hass) return undefined;
    try {
      return await this.hass.callWS<T>({ type: `family_planner/${command}`, ...payload });
    } catch (e) {
      this.error = errorText(e, "Unbekannter Fehler");
      this.notify();
      throw e;
    }
  }

  dismissError(): void {
    this.error = undefined;
    this.notify();
  }

  // ─── Who is here ─────────────────────────────────────────────────────────

  get members(): Member[] {
    return this.data?.members ?? [];
  }

  member(id: string | null | undefined): Member | undefined {
    return id ? this.members.find((m) => m.id === id) : undefined;
  }

  /** The profile linked to the Home Assistant user */
  get me(): Member | undefined {
    return this.member(this.session?.member_id);
  }

  /** Who uses the device right now: the chosen profile, else the own one */
  get active(): Member | undefined {
    return this.member(this.activeId) ?? this.me;
  }

  /** A shared device (wall tablet) without own profile still has to pick one */
  get needsProfile(): boolean {
    return this.members.length > 0 && !this.active;
  }

  setActive(id: string): void {
    this.activeId = id;
    writeActive(id);
    this.notify();
  }

  /** Managing the family: the backend allows it, and the device is not in a child's hands */
  get canManage(): boolean {
    if (!this.session?.can_manage) return false;
    const active = this.active;
    return !active || active.role === "adult";
  }

  get hasAdult(): boolean {
    return this.members.some((m) => m.role === "adult");
  }

  // ─── Family ──────────────────────────────────────────────────────────────

  saveFamily(name: string): Promise<unknown> {
    return this.call("family/save", { name });
  }

  async saveMember(fields: Partial<Member> & Pick<Member, "name" | "avatar" | "color" | "role">): Promise<Member | undefined> {
    const { id, ...rest } = fields;
    const saved = await this.call<Member>("member/save", { ...rest, ...(id ? { member_id: id } : {}) });
    // The first own profile becomes the active one on this device
    if (saved && !this.activeId && saved.user_id === this.session?.user_id) this.setActive(saved.id);
    return saved;
  }

  deleteMember(id: string): Promise<unknown> {
    return this.call("member/delete", { member_id: id });
  }

  users(): Promise<HaUser[] | undefined> {
    return this.call<HaUser[]>("users");
  }

  // ─── Shopping ────────────────────────────────────────────────────────────

  get shopping(): ShoppingItem[] {
    return this.data?.shopping_items ?? [];
  }

  get suggestions(): Suggestion[] {
    return this.data?.shopping_suggestions ?? [];
  }

  addText(text: string): Promise<unknown> {
    return this.call("shopping/add", { text, by: this.active?.id ?? null });
  }

  addEntries(
    entries: { name: string; quantity?: string | null; category?: string | null }[],
    mode: "replace" | "merge" = "replace"
  ): Promise<unknown> {
    return this.call("shopping/add", { entries, mode, by: this.active?.id ?? null });
  }

  updateItem(id: string, fields: Partial<Pick<ShoppingItem, "name" | "quantity" | "category">>): Promise<unknown> {
    return this.call("shopping/update", { item_id: id, ...fields });
  }

  toggle(item: ShoppingItem): Promise<unknown> {
    const checked = !item.checked;
    // Instant feedback; the backend's echo replaces this row a moment later
    this.handle({
      type: "change",
      collection: "shopping_items",
      op: "upsert",
      key: item.id,
      item: {
        ...item,
        checked,
        checked_at: checked ? new Date().toISOString() : null,
        checked_by: checked ? this.active?.id ?? null : null,
      },
    });
    return this.call("shopping/check", { item_id: item.id, checked, by: this.active?.id ?? null }).catch(() => {
      // Put the row back as the backend has it
      this.handle({ type: "change", collection: "shopping_items", op: "upsert", key: item.id, item });
    });
  }

  removeItem(id: string): Promise<unknown> {
    return this.call("shopping/delete", { item_ids: [id] });
  }

  clearChecked(): Promise<unknown> {
    return this.call("shopping/clear_checked");
  }

  forgetSuggestion(key: string): Promise<unknown> {
    return this.call("shopping/forget_suggestion", { key });
  }

  // ─── Calendar ────────────────────────────────────────────────────────────

  calendarSources(): CalendarSource[] {
    const states = this.hass?.states;
    const nameOf = (id: string) => String(states?.[id]?.attributes.friendly_name ?? id);
    const sources: CalendarSource[] = [];
    const own = this.data?.own_calendar;
    if (own) sources.push({ entityId: own, name: nameOf(own), memberId: null, holiday: false, own: true });
    for (const c of this.data?.family.calendars ?? []) {
      // A calendar removed from Home Assistant is skipped instead of failing
      if (c.entity_id === own || (states && !states[c.entity_id])) continue;
      sources.push({ entityId: c.entity_id, name: nameOf(c.entity_id), memberId: c.member_id, holiday: c.holidays, own: false });
    }
    return sources;
  }

  event(id: string | null): FamilyEvent | undefined {
    return id ? this.data?.events.find((e) => e.id === id) : undefined;
  }

  /**
   * Shows the calendar for a window. Reading from Home Assistant can take a second (iCloud and
   * Google are asked each time), so windows are kept: what is known shows at once – also from a
   * larger window that covers this one – and is refreshed in the background when older than a few minutes.
   */
  loadCalendar(from: Date, to: Date): void {
    const key = windowKey(from, to);
    const current = this.calendar;
    const exact = this.windows.get(key);
    const cover =
      exact ??
      [...this.windows.values()]
        .filter((w) => w.from <= from && w.to >= to && w.loadedAt > 0)
        .sort((a, b) => b.loadedAt - a.loadedAt)[0];
    const fresh = !!cover && Date.now() - cover.loadedAt < CALENDAR_REFRESH_MS;
    // Being read already – for this window or a larger one (like right after connecting)
    const inFlight = [...this.calendarFetches.keys()].some((k) => {
      const [f, t] = k.split("|").map(Number);
      return f <= from.getTime() && t >= to.getTime();
    });
    const needsFetch = !fresh && !inFlight;
    const items = cover
      ? cover.items.filter((o) => o.start < to && o.end > from)
      : current && windowKey(current.from, current.to) === key
        ? current.items
        : [];
    const same = current && windowKey(current.from, current.to) === key;
    // Nothing new to show: don't redraw (this runs during every render)
    if (same && !needsFetch && current.loadedAt === (cover?.loadedAt ?? 0) && current.loading === !fresh) return;
    this.calendar = {
      from,
      to,
      items,
      loading: !fresh,
      failed: cover?.failed ?? [],
      loadedAt: cover?.loadedAt ?? 0,
    };
    if (needsFetch) this.fetchWindow(from, to);
    this.notify();
  }

  /** Reads a window in the background so the calendar is there when it's opened */
  prefetchCalendar(from: Date, to: Date): void {
    const key = windowKey(from, to);
    const known = this.windows.get(key);
    if (this.calendarFetches.has(key) || (known && Date.now() - known.loadedAt < CALENDAR_REFRESH_MS)) return;
    this.fetchWindow(from, to);
  }

  private fetchWindow(from: Date, to: Date): void {
    const hass = this.hass;
    if (!hass || !this.data) return;
    const key = windowKey(from, to);
    const generation = this.calendarGeneration;
    const range = `start=${encodeURIComponent(from.toISOString())}&end=${encodeURIComponent(to.toISOString())}`;
    const events = this.data.events;
    const birthdays = this.data.birthdays ?? [];
    const birthdayMembers = (uid: string): string[] => {
      const memberId = birthdays.find((b) => `${BIRTHDAY_UID}${b.id}` === uid)?.member_id;
      return memberId ? [memberId] : [];
    };
    const sources = this.calendarSources();
    const fetch = Promise.all(
      sources.map(async (source) => {
        try {
          const list = await hass.callApi<HaCalendarEvent[]>("GET", `calendars/${source.entityId}?${range}`);
          return list.map((e) => {
            const mine = source.own ? events.find((x) => x.id === e.uid) : undefined;
            return toOccurrence(source.entityId, e, {
              category: mine?.category ?? null,
              responsibleId: mine?.responsible_id ?? null,
              // Birthdays come through the planner's calendar but are edited in the birthday list
              own: source.own && !e.uid?.startsWith(BIRTHDAY_UID),
              birthday: source.own && !!e.uid?.startsWith(BIRTHDAY_UID),
              holiday: source.holiday,
              // Own events name their people; a person's calendar belongs to that person
              memberIds: source.own
                ? e.uid?.startsWith(BIRTHDAY_UID)
                  ? birthdayMembers(e.uid)
                  : events.find((x) => x.id === e.uid)?.member_ids ?? []
                : source.memberId
                  ? [source.memberId]
                  : [],
            });
          });
        } catch {
          return source.entityId;
        }
      })
    ).then((results) => {
      this.calendarFetches.delete(key);
      // Events or the calendar choice changed meanwhile: this answer is outdated
      if (generation !== this.calendarGeneration) return;
      const window: CalendarWindow = {
        from,
        to,
        items: results.flatMap((r) => (typeof r === "string" ? [] : r)),
        loading: false,
        failed: results.filter((r): r is string => typeof r === "string"),
        loadedAt: Date.now(),
      };
      this.windows.delete(key);
      this.windows.set(key, window);
      while (this.windows.size > MAX_WINDOWS) this.windows.delete(this.windows.keys().next().value!);
      this.knownChanged = true;
      const current = this.calendar;
      // Shown now, or covered by what was just read: show it
      if (current && current.from >= from && current.to <= to) {
        const exact = windowKey(current.from, current.to) === key;
        this.calendar = {
          ...current,
          items: exact ? window.items : window.items.filter((o) => o.start < current.to && o.end > current.from),
          loading: false,
          failed: window.failed,
          loadedAt: window.loadedAt,
        };
        this.notify();
      } else if (this.knownChanged) {
        // Views that only look up known events (meal plan, lunchboxes) redraw
        this.notify();
      }
      this.knownChanged = false;
    });
    this.calendarFetches.set(key, fetch);
  }

  /** Own events or the calendar choice changed: everything kept is outdated, read the shown window again */
  reloadCalendar(): void {
    this.calendarGeneration++;
    this.calendarFetches.clear();
    for (const w of this.windows.values()) w.loadedAt = 0;
    const current = this.calendar;
    if (!current) return;
    this.fetchWindow(current.from, current.to);
    this.calendar = { ...current, loading: true };
    this.notify();
  }

  saveEvent(fields: EventFields, target?: { id: string; occurrence?: string | null; scope?: Scope }): Promise<unknown> {
    return this.call("event/save", {
      ...fields,
      ...(target ? { event_id: target.id, scope: target.scope ?? "all" } : {}),
      ...(target?.occurrence ? { occurrence: target.occurrence } : {}),
    });
  }

  deleteEvent(id: string, occurrence: string | null, scope: Scope): Promise<unknown> {
    return this.call("event/delete", { event_id: id, scope, ...(occurrence ? { occurrence } : {}) });
  }

  saveCalendars(calendars: CalendarSetting[]): Promise<unknown> {
    return this.call("calendar/settings", { calendars });
  }

  // ─── Recipes and meal plan ───────────────────────────────────────────────

  get recipes(): Recipe[] {
    return this.data?.recipes ?? [];
  }

  recipe(id: string | null | undefined): Recipe | undefined {
    return id ? this.recipes.find((r) => r.id === id) : undefined;
  }

  get plan(): PlanEntry[] {
    return this.data?.meal_plan ?? [];
  }

  saveRecipe(fields: {
    id?: string;
    title: string;
    emoji: string;
    servings: number;
    prep_minutes: number | null;
    ingredients: Ingredient[];
    instructions: string | null;
    source_url: string | null;
  }): Promise<Recipe | undefined> {
    const { id, ...rest } = fields;
    return this.call<Recipe>("recipe/save", { ...rest, ...(id ? { recipe_id: id } : {}), by: this.active?.id ?? null });
  }

  deleteRecipe(id: string): Promise<unknown> {
    return this.call("recipe/delete", { recipe_id: id });
  }

  setFavorite(id: string, favorite: boolean): Promise<unknown> {
    return this.call("recipe/favorite", { recipe_id: id, favorite });
  }

  /** Reads a recipe from a web page (nothing is saved). Errors come back with their code. */
  importRecipe(url: string): Promise<ImportedRecipe> {
    if (!this.hass) return Promise.reject(new Error("offline"));
    return this.hass.callWS<ImportedRecipe>({ type: "family_planner/recipe/import", url });
  }

  setPlanEntry(date: string, slot: string, value: { recipeId?: string | null; title?: string | null; servings?: number | null }): Promise<unknown> {
    return this.call("plan/set", {
      date,
      slot,
      recipe_id: value.recipeId ?? null,
      title: value.title ?? null,
      servings: value.servings ?? null,
      by: this.active?.id ?? null,
    });
  }

  removePlanEntry(id: string): Promise<unknown> {
    return this.call("plan/remove", { entry_id: id });
  }

  async copyWeek(fromMonday: string, toMonday: string): Promise<number> {
    const result = await this.call<{ copied: number }>("plan/copy_week", { from_monday: fromMonday, to_monday: toMonday, by: this.active?.id ?? null });
    return result?.copied ?? 0;
  }

  // ─── Chores and rewards ──────────────────────────────────────────────────

  get chores(): Chore[] {
    return this.data?.chores ?? [];
  }

  get completions(): Completion[] {
    return this.data?.completions ?? [];
  }

  get rewards(): Reward[] {
    return this.data?.rewards ?? [];
  }

  chore(id: string | null | undefined): Chore | undefined {
    return id ? this.chores.find((c) => c.id === id) : undefined;
  }

  balance(memberId: string): number {
    return balanceOf(memberId, this.data?.family.star_carry ?? {}, this.completions, this.rewards);
  }

  saveChore(fields: Omit<Chore, "id" | "created_by" | "created_at"> & { id?: string }): Promise<Chore | undefined> {
    const { id, ...rest } = fields;
    return this.call<Chore>("chore/save", { ...rest, ...(id ? { chore_id: id } : {}), by: this.active?.id ?? null });
  }

  /** Someone else does it: this day only, or from now on */
  moveChore(chore: Chore, dueDate: string, memberId: string | null, always: boolean): Promise<unknown> {
    return this.call("chore/move", { chore_id: chore.id, due_date: dueDate, member_id: memberId, always });
  }

  deleteChore(id: string): Promise<unknown> {
    return this.call("chore/delete", { chore_id: id });
  }

  /** Ticking off is applied at once; the stars go to whose turn it was (else to who ticks it off). */
  setDone(chore: Chore, dueDate: string, done: boolean, assigneeId: string | null): Promise<unknown> {
    const key = `${chore.id}|${dueDate}`;
    const before = this.completions.find((c) => c.key === key);
    const by = this.active?.id ?? null;
    if (done) {
      const item: Completion = {
        key,
        chore_id: chore.id,
        due_date: dueDate,
        completed_by: assigneeId ?? by,
        completed_at: new Date().toISOString(),
        stars: chore.stars,
      };
      this.handle({ type: "change", collection: "completions", op: "upsert", key, item });
    } else {
      this.handle({ type: "change", collection: "completions", op: "delete", key });
    }
    return this.call("chore/done", { chore_id: chore.id, due_date: dueDate, done, by }).catch(() => {
      this.handle(
        before
          ? { type: "change", collection: "completions", op: "upsert", key, item: before }
          : { type: "change", collection: "completions", op: "delete", key }
      );
    });
  }

  saveReward(fields: Pick<Reward, "title" | "emoji" | "member_id" | "cost"> & { id?: string }): Promise<Reward | undefined> {
    const { id, ...rest } = fields;
    return this.call<Reward>("reward/save", { ...rest, ...(id ? { reward_id: id } : {}) });
  }

  deleteReward(id: string): Promise<unknown> {
    return this.call("reward/delete", { reward_id: id });
  }

  redeemReward(id: string): Promise<unknown> {
    return this.call("reward/redeem", { reward_id: id, by: this.active?.id ?? null });
  }

  // ─── Lunchboxes ──────────────────────────────────────────────────────────

  get lunchboxPlans(): LunchboxPlan[] {
    return this.data?.lunchbox_plans ?? [];
  }

  get lunchboxItems(): LunchboxItem[] {
    return this.data?.lunchbox_items ?? [];
  }

  importLunchboxes(
    plans: {
      name: string;
      from_month: number | null;
      to_month: number | null;
      cycle_weeks: number;
      cycle_start: string;
      notes: string | null;
      items: { week: number; weekday: number; box: string; box_order: number; member_id: string | null; items: string[] }[];
    }[],
    notes: string
  ): Promise<unknown> {
    return this.call("lunchbox/import", { plans, notes });
  }

  saveLunchboxCell(
    target: { id: string } | { plan_id: string; week: number; weekday: number; box: string; box_order: number; member_id: string | null },
    items: string[]
  ): Promise<unknown> {
    const { id, ...rest } = target as { id?: string } & Record<string, unknown>;
    return this.call("lunchbox/cell", id ? { item_id: id, items } : { ...rest, items });
  }

  setLunchboxCycle(cycleStart: string): Promise<unknown> {
    return this.call("lunchbox/cycle", { cycle_start: cycleStart });
  }

  /**
   * Right after connecting: one window that covers today, this week, the next 30 days
   * and this month's grid – so "Heute" and "Kalender" open with their events already there.
   */
  private prefetchStart(): void {
    const today = startOfDay(new Date());
    const gridStart = startOfWeek(new Date(today.getFullYear(), today.getMonth(), 1));
    const gridEnd = addDays(gridStart, 42);
    const listEnd = addDays(today, 31);
    this.prefetchCalendar(gridStart, gridEnd > listEnd ? gridEnd : listEnd);
  }

  // ─── Syncing the shopping list ───────────────────────────────────────────

  syncTargets(): Promise<SyncTargets | undefined> {
    return this.call<SyncTargets>("shopping/sync_targets");
  }

  setShoppingSync(entityId: string | null): Promise<{ current: string | null; error: string | null } | undefined> {
    return this.call("shopping/sync", { entity_id: entityId });
  }

  /** Display name of the synced list, from Home Assistant's states */
  get shoppingSyncName(): string | null {
    const id = this.data?.family.shopping_sync;
    if (!id) return null;
    const states = this.hass?.states as Record<string, { attributes?: { friendly_name?: string } } | undefined> | undefined;
    return states?.[id]?.attributes?.friendly_name ?? id;
  }

  /**
   * Events between two dates from what is already known (the shown window or a kept one);
   * reads them in the background when nothing covers the range yet. Does not change the calendar view.
   */
  knownEvents(from: Date, to: Date): Occurrence[] {
    const covers = (w: CalendarWindow | undefined) => !!w && w.loadedAt > 0 && w.from <= from && w.to >= to;
    const window = covers(this.calendar) ? this.calendar : [...this.windows.values()].find(covers);
    if (!window) {
      this.prefetchCalendar(startOfWeek(from), addDays(startOfWeek(from), Math.max(14, Math.ceil((to.getTime() - from.getTime()) / 86400e3) + 7)));
      return [];
    }
    return window.items.filter((o) => o.start < to && o.end > from);
  }

  notifyTargets(): Promise<NotifyTargets> {
    return this.call<NotifyTargets>("notify/targets") as Promise<NotifyTargets>;
  }

  setNotify(memberId: string, services: string[] | null): Promise<unknown> {
    return this.call("notify/set", { member_id: memberId, services });
  }

  testNotify(memberId: string): Promise<{ services: string[] }> {
    return this.call<{ services: string[] }>("notify/test", { member_id: memberId }) as Promise<{ services: string[] }>;
  }

  setWeeklyPreview(enabled: boolean, weekday: number, time: string): Promise<unknown> {
    return this.call("preview/set", { enabled, weekday, time });
  }

  sendPreview(): Promise<{ title: string; message: string; services: string[] }> {
    return this.call<{ title: string; message: string; services: string[] }>("preview/send") as Promise<{ title: string; message: string; services: string[] }>;
  }

  setWeather(entityId: string | null): Promise<unknown> {
    return this.call("weather", { entity_id: entityId });
  }

  setLunchAway(weekdays: number[], closedWords: string[]): Promise<unknown> {
    return this.call("meals/lunch_away", { weekdays, closed_words: closedWords });
  }

  // ─── Birthdays ───────────────────────────────────────────────────────────

  get birthdays(): Birthday[] {
    return this.data?.birthdays ?? [];
  }

  /** date: "1958-07-02", without a year "--07-02" */
  saveBirthday(fields: { id?: string; name: string; nickname: string; date: string; member_id: string | null }): Promise<Birthday | undefined> {
    const { id, ...rest } = fields;
    return this.call<Birthday>("birthday/save", { ...rest, ...(id ? { birthday_id: id } : {}) });
  }

  deleteBirthday(id: string): Promise<unknown> {
    return this.call("birthday/delete", { birthday_id: id });
  }

  // ─── Reminders (to-do lists such as iOS reminders) ───────────────────────

  get reminderLists(): ReminderList[] {
    return this.data?.family.reminder_lists ?? [];
  }

  /** Follows the chosen lists: Home Assistant sends their items now and after every change */
  private syncReminders(): void {
    const hass = this.hass;
    if (!hass) return;
    const wanted = new Set(this.reminderLists.map((l) => l.entity_id));
    for (const [id, sub] of this.reminderSubs) {
      if (wanted.has(id)) continue;
      sub.then((stop) => stop()).catch(() => {});
      this.reminderSubs.delete(id);
      this.reminderItems.delete(id);
    }
    for (const id of wanted) {
      if (this.reminderSubs.has(id)) continue;
      const sub = hass.connection.subscribeMessage<{ items: TodoItem[] }>(
        (msg) => {
          this.reminderItems.set(id, msg.items ?? []);
          this.notify();
        },
        { type: "todo/item/subscribe", entity_id: id }
      );
      sub.catch(() => this.reminderSubs.delete(id));
      this.reminderSubs.set(id, sub);
    }
  }

  /** Open reminders for a person: their lists and the lists for everyone, earliest due first */
  remindersFor(memberId: string | null): { entityId: string; item: TodoItem; memberId: string | null }[] {
    const lists = this.reminderLists.filter((l) => !l.member_id || !memberId || l.member_id === memberId);
    const due = (i: TodoItem) => (i.due ? new Date(i.due.length === 10 ? `${i.due}T23:59:59` : i.due).getTime() : Infinity);
    // Chores written into the same list already have their own panel
    const chores = new Set(this.chores.map((c) => `${c.emoji} ${c.title}`));
    return lists
      .flatMap((l) => (this.reminderItems.get(l.entity_id) ?? []).filter((i) => i.status === "needs_action" && !chores.has(i.summary)).map((item) => ({ entityId: l.entity_id, item, memberId: l.member_id })))
      .sort((a, b) => due(a.item) - due(b.item) || a.item.summary.localeCompare(b.item.summary));
  }

  /** Ticked off on the start page: done in iOS too */
  completeReminder(entityId: string, uid: string): Promise<unknown> {
    const before = this.reminderItems.get(entityId) ?? [];
    this.reminderItems.set(entityId, before.filter((i) => i.uid !== uid));
    this.notify();
    return this.hass!
      .callWS({ type: "call_service", domain: "todo", service: "update_item", service_data: { item: uid, status: "completed" }, target: { entity_id: entityId } })
      .catch((e: unknown) => {
        this.reminderItems.set(entityId, before);
        this.notify();
        throw e;
      });
  }

  /** The reminder lists a person sees (theirs and the family's), with their names */
  reminderListsFor(memberId: string | null): { entityId: string; name: string; memberId: string | null }[] {
    return this.reminderLists
      .filter((l) => !l.member_id || !memberId || l.member_id === memberId)
      .map((l) => ({
        entityId: l.entity_id,
        name: String((this.hass?.states ?? {})[l.entity_id]?.attributes?.friendly_name ?? l.entity_id.replace(/^todo\./, "")).replace(/^\S+@\S+\s+/, ""),
        memberId: l.member_id,
      }));
  }

  private todoService(service: string, entityId: string, data: Record<string, unknown>): Promise<unknown> {
    return this.hass!.callWS({ type: "call_service", domain: "todo", service, service_data: data, target: { entity_id: entityId } });
  }

  addReminder(entityId: string, summary: string, due: Record<string, string>): Promise<unknown> {
    return this.todoService("add_item", entityId, { item: summary, ...due });
  }

  /** New title and due date; `due` empty = no date */
  async updateReminder(entityId: string, uid: string, summary: string, due: Record<string, string>): Promise<void> {
    const item = (this.reminderItems.get(entityId) ?? []).find((i) => i.uid === uid);
    if (!Object.keys(due).length && item?.due) {
      // Home Assistant removes a date only by adding the item anew
      await this.todoService("add_item", entityId, { item: summary, ...(item.description ? { description: item.description } : {}) });
      await this.todoService("remove_item", entityId, { item: uid });
      return;
    }
    await this.todoService("update_item", entityId, { item: uid, rename: summary, ...due });
  }

  /** Into another list: added there, then removed here */
  async moveReminder(from: string, uid: string, to: string, summary: string, due: Record<string, string>): Promise<void> {
    const item = (this.reminderItems.get(from) ?? []).find((i) => i.uid === uid);
    await this.todoService("add_item", to, { item: summary, ...due, ...(item?.description ? { description: item.description } : {}) });
    await this.todoService("remove_item", from, { item: uid });
  }

  deleteReminder(entityId: string, uid: string): Promise<unknown> {
    const before = this.reminderItems.get(entityId) ?? [];
    this.reminderItems.set(entityId, before.filter((i) => i.uid !== uid));
    this.notify();
    return this.todoService("remove_item", entityId, { item: uid }).catch((e: unknown) => {
      this.reminderItems.set(entityId, before);
      this.notify();
      throw e;
    });
  }

  reminderItem(entityId: string, uid: string): TodoItem | undefined {
    return (this.reminderItems.get(entityId) ?? []).find((i) => i.uid === uid);
  }

  setChoreLists(lists: { member_id: string; entity_id: string }[]): Promise<{ errors: Record<string, string> } | undefined> {
    return this.call("chores/lists", { lists });
  }

  setReminderLists(lists: ReminderList[]): Promise<unknown> {
    return this.call("reminders/lists", { lists });
  }
}
