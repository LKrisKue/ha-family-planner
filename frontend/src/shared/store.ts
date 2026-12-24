import type { ReactiveElement } from "lit";
import type {
  Collection,
  Family,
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

type Item = Member | ShoppingItem | Suggestion;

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

  private hosts = new Set<ReactiveElement>();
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
  }

  /** Applies a message from the backend. Public for the preview and tests. */
  handle(event: PlannerEvent): void {
    if (event.type === "snapshot") {
      this.data = event.data;
      this.session = event.session;
      this.fatal = undefined;
    } else if (event.type === "session") {
      this.session = event.session;
    } else if (this.data) {
      if (event.collection === "family") {
        this.data = { ...this.data, family: event.item as Family };
      } else {
        this.data = { ...this.data, [event.collection]: this.apply(event.collection, event) };
      }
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
}
