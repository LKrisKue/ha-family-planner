import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { describeWeekdays } from "../lib/chores.ts";
import {
  applyProposals,
  assignTo,
  calendarOwner,
  proposals,
  shortName,
  type Assignments,
  type NamedEntity,
  type Owner,
  type Proposal,
} from "../lib/owners.ts";
import { icon, mdiPencil } from "../shared/icons.ts";
import type { Member, SyncTargets } from "../shared/types.ts";
import type { PlannerStore } from "../shared/store.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { settingsStyles } from "../styles/settings.ts";
import { StoreElement } from "./store-element.ts";

/** Calendars of Home Assistant the planner can show (not its own) */
function calendarEntities(store: PlannerStore): NamedEntity[] {
  const own = store.data?.own_calendar;
  return Object.values(store.hass?.states ?? {})
    .filter((s) => s.entity_id.startsWith("calendar.") && s.entity_id !== own)
    .map((s) => ({ entity_id: s.entity_id, name: String(s.attributes.friendly_name ?? s.entity_id) }))
    .sort((a, b) => shortName(a.name).localeCompare(shortName(b.name)));
}

/** To-do lists for reminders and chores: not Bring! and not the shopping list's partner */
function todoEntities(store: PlannerStore, targets?: SyncTargets): NamedEntity[] {
  const partner = store.data?.family.shopping_sync;
  return (targets?.lists ?? [])
    .filter((l) => l.integration !== "bring" && l.entity_id !== partner)
    .map((l) => ({ entity_id: l.entity_id, name: l.name }))
    .sort((a, b) => shortName(a.name).localeCompare(shortName(b.name)));
}

function assignments(store: PlannerStore): Assignments {
  const family = store.data?.family;
  return { calendars: family?.calendars ?? [], reminders: family?.reminder_lists ?? [], chores: family?.chore_lists ?? [] };
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Saves what changed; the chore list's first transfer error, if any */
async function saveAssignments(store: PlannerStore, next: Assignments): Promise<string | undefined> {
  const now = assignments(store);
  if (!same(now.calendars, next.calendars)) await store.saveCalendars(next.calendars);
  if (!same(now.reminders, next.reminders)) await store.setReminderLists(next.reminders);
  if (!same(now.chores, next.chores)) {
    const answer = await store.setChoreLists(next.chores);
    return Object.values(answer?.errors ?? {})[0];
  }
  return undefined;
}

type Sheet = { type: "owner"; owner: string | "family" } | { type: "proposals" } | { type: "shopping" } | { type: "kita" };

/** All the settings of the family in one place: per person, and for everyone. Adults only. */
export class SettingsView extends StoreElement {
  @state() private targets?: SyncTargets;
  @state() private sheet?: Sheet;
  private sheetKey = 0;

  static styles = [base, calendarStyles, settingsStyles, css`:host { display: block; }`];

  connectedCallback(): void {
    super.connectedCallback();
    this.loadTargets();
  }

  private loadTargets(): void {
    if (!this.store.canManage) return;
    this.store
      .syncTargets()
      .then((targets) => (this.targets = targets))
      .catch(() => {});
  }

  private open(sheet: Sheet): void {
    this.sheetKey++;
    this.sheet = sheet;
  }

  private closed = (): void => {
    this.sheet = undefined;
    this.loadTargets(); // Bring! may have changed which lists are free
  };

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  private tags(entities: NamedEntity[], ids: string[]) {
    const names = new Map(entities.map((e) => [e.entity_id, shortName(e.name)]));
    if (!ids.length) return html`<span class="assign-row__empty">–</span>`;
    // An entity that is gone from Home Assistant still shows, by its id
    return ids.map((id) => html`<span class="tag" title=${id}>${names.get(id) ?? id}</span>`);
  }

  private row(emoji: string, label: string, value: unknown) {
    return html`<div class="assign-row">
      <dt aria-hidden="true">${emoji}</dt>
      <dd class="assign-row__label">${label}</dd>
      <dd class="assign-row__value">${value}</dd>
    </div>`;
  }

  private memberCard(m: Member, calendars: NamedEntity[], lists: NamedEntity[]) {
    const t = this.t;
    const now = assignments(this.store);
    const own = (owner: Owner) => now.calendars.filter((c) => calendarOwner(c) === owner).map((c) => c.entity_id);
    const reminders = now.reminders.filter((l) => l.member_id === m.id).map((l) => l.entity_id);
    const chores = now.chores.filter((l) => l.member_id === m.id).map((l) => l.entity_id);
    const birthday = this.store.birthdays.find((b) => b.member_id === m.id);
    const who = m.role === "child" ? t("role.child") : m.user_id ? t("settings.linked") : t("role.adult");
    return html`<section class="owner-card" aria-labelledby=${`owner-${m.id}`}>
      <header class="owner-card__head">
        <fp-avatar .member=${m} size="s"></fp-avatar>
        <div class="owner-card__who">
          <h2 id=${`owner-${m.id}`}>${m.name}</h2>
          <span>${who}</span>
        </div>
      </header>
      <dl class="assign-list">
        ${this.row("📅", t("settings.calendars"), this.tags(calendars, own(m.id)))}
        ${this.row("🔔", t("settings.reminders"), this.tags(lists, reminders))}
        ${this.row("✅", t("settings.chores"), this.tags(lists, chores))}
        ${birthday
          ? this.row(
              "🎂",
              t("settings.birthday"),
              new Intl.DateTimeFormat(this.language, { day: "numeric", month: "long" }).format(new Date(2000, birthday.month - 1, birthday.day))
            )
          : nothing}
      </dl>
      <button type="button" class="btn btn--small owner-card__edit" @click=${() => this.open({ type: "owner", owner: m.id })}>
        ${icon(mdiPencil)} ${t("settings.assign")}
      </button>
    </section>`;
  }

  private familyCard(calendars: NamedEntity[], lists: NamedEntity[]) {
    const t = this.t;
    const family = this.store.data?.family;
    const now = assignments(this.store);
    const shared = now.calendars.filter((c) => calendarOwner(c) === "family").map((c) => c.entity_id);
    const holidays = now.calendars.filter((c) => c.holidays).map((c) => c.entity_id);
    const reminders = now.reminders.filter((l) => l.member_id === null).map((l) => l.entity_id);
    const bring = family?.shopping_sync;
    const bringName = (this.targets?.lists ?? []).find((l) => l.entity_id === bring)?.name;
    const kita = family?.lunch_away?.weekdays ?? [];
    const action = (emoji: string, label: string, value: unknown, sheet: Sheet) => html`<div class="assign-row assign-row--action">
      <dt aria-hidden="true">${emoji}</dt>
      <dd>
        <div class="assign-row__label">${label}</div>
        <div class="assign-row__value">${value}</div>
      </dd>
      <dd><button type="button" class="link-btn" @click=${() => this.open(sheet)}>${t("settings.change")}</button></dd>
    </div>`;
    return html`<section class="owner-card owner-card--family" aria-labelledby="owner-family">
      <header class="owner-card__head">
        <span class="owner-card__family-icon" aria-hidden="true">🏡</span>
        <div class="owner-card__who">
          <h2 id="owner-family">${t("settings.family")}</h2>
          <span>${t("settings.family_hint")}</span>
        </div>
      </header>
      <dl class="assign-list">
        ${this.row("📅", t("settings.shared_calendars"), this.tags(calendars, shared))}
        ${this.row("🎉", t("settings.holidays"), this.tags(calendars, holidays))}
        ${this.row("🔔", t("settings.family_reminders"), this.tags(lists, reminders))}
      </dl>
      <button type="button" class="btn btn--small owner-card__edit" @click=${() => this.open({ type: "owner", owner: "family" })}>
        ${icon(mdiPencil)} ${t("settings.assign")}
      </button>
      <dl class="assign-list">
        ${action(
          "🛒",
          t("settings.shopping"),
          bring ? html`<span class="tag">${shortName(bringName ?? bring)}</span>` : html`<span class="assign-row__empty">${t("settings.off")}</span>`,
          { type: "shopping" }
        )}
        ${action(
          "🏫",
          t("settings.kita"),
          kita.length ? describeWeekdays(kita, this.language) : html`<span class="assign-row__empty">${t("settings.off")}</span>`,
          { type: "kita" }
        )}
      </dl>
    </section>`;
  }

  private sheetElement() {
    const sheet = this.sheet;
    if (!sheet) return nothing;
    const { store, t } = this;
    let element;
    if (sheet.type === "owner")
      element = html`<fp-owner-sheet .store=${store} .t=${t} .owner=${sheet.owner} .targets=${this.targets} @closed=${this.closed}></fp-owner-sheet>`;
    else if (sheet.type === "proposals")
      element = html`<fp-proposal-sheet .store=${store} .t=${t} .targets=${this.targets} @closed=${this.closed}></fp-proposal-sheet>`;
    else if (sheet.type === "shopping") element = html`<fp-shopping-sync .store=${store} .t=${t} @closed=${this.closed}></fp-shopping-sync>`;
    else element = html`<fp-lunch-away-sheet .store=${store} .t=${t} @closed=${this.closed}></fp-lunch-away-sheet>`;
    return keyed(this.sheetKey, element);
  }

  render() {
    const { store, t } = this;
    if (!store.canManage) return html`<p class="notice">${t("settings.adults_only")}</p>`;
    const calendars = calendarEntities(store);
    const lists = todoEntities(store, this.targets);
    const now = assignments(store);
    const found = this.targets ? proposals(calendars, lists, now, store.members) : [];
    const used = new Set([...now.calendars, ...now.reminders, ...now.chores].map((x) => x.entity_id));
    const unused = [...calendars, ...lists].filter((e) => !used.has(e.entity_id));
    return html`<div class="stack stack--wide">
        <header class="page-head">
          <h1>${t("settings.title")}</h1>
        </header>
        <p class="help-text">${t("settings.intro")}</p>
        ${found.length
          ? html`<div class="notice hint">
              <p>${t("settings.proposals_hint", { n: found.length })}</p>
              <button type="button" class="btn btn--small btn--primary" @click=${() => this.open({ type: "proposals" })}>${t("settings.proposals_open")}</button>
            </div>`
          : nothing}
        <div class="settings-grid">
          ${this.familyCard(calendars, lists)} ${store.members.map((m) => this.memberCard(m, calendars, lists))}
        </div>
        ${unused.length && this.targets
          ? html`<section class="unused">
              <h2>${t("settings.unused")}</h2>
              <p class="help-text">${t("settings.unused_help")}</p>
              <div class="assign-row__value">${unused.map((e) => html`<span class="tag" title=${e.entity_id}>${shortName(e.name)}</span>`)}</div>
            </section>`
          : nothing}
        ${store.error ? html`<p class="error-text" role="alert">${t("family.error", { message: store.error })}</p>` : nothing}
      </div>
      ${this.sheetElement()}`;
  }
}

/** Which calendars and lists belong to one person, or to the whole family. Fires "closed". */
export class OwnerSheet extends StoreElement {
  @property({ attribute: false }) owner: string | "family" = "family";
  @property({ attribute: false }) targets?: SyncTargets;
  @state() private calendars = new Set<string>();
  @state() private holidays = new Set<string>();
  @state() private reminders = new Set<string>();
  @state() private chores = "";
  @state() private busy = false;
  @state() private problem?: string;

  static styles = [base, calendarStyles, settingsStyles, css`:host { display: contents; }`];

  connectedCallback(): void {
    super.connectedCallback();
    const now = assignments(this.store);
    const family = this.owner === "family";
    this.calendars = new Set(now.calendars.filter((c) => (family ? calendarOwner(c) === "family" || c.holidays : calendarOwner(c) === this.owner)).map((c) => c.entity_id));
    this.holidays = new Set(now.calendars.filter((c) => c.holidays).map((c) => c.entity_id));
    this.reminders = new Set(now.reminders.filter((l) => l.member_id === (family ? null : this.owner)).map((l) => l.entity_id));
    this.chores = now.chores.find((l) => l.member_id === this.owner)?.entity_id ?? "";
  }

  private toggle(set: "calendars" | "holidays" | "reminders", id: string, on: boolean): void {
    const next = new Set(this[set]);
    if (on) next.add(id);
    else next.delete(id);
    this[set] = next;
  }

  /** "bei Mila" – where a calendar or list is now, if not with this owner */
  private elsewhere(owner: Owner | undefined): string | undefined {
    if (owner === undefined || owner === this.owner || (this.owner === "family" && (owner === "family" || owner === "holidays"))) return undefined;
    if (owner === "family") return this.t("settings.now_family");
    if (owner === "holidays") return this.t("settings.now_holidays");
    const m = this.store.members.find((x) => x.id === owner);
    return m ? this.t("settings.now_with", { name: m.name }) : undefined;
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    this.busy = true;
    this.problem = undefined;
    try {
      const family = this.owner === "family";
      const next = assignTo(assignments(this.store), this.owner, {
        calendars: [...this.calendars],
        holidays: family ? [...this.holidays].filter((id) => this.calendars.has(id)) : undefined,
        reminders: [...this.reminders],
        chores: family ? undefined : this.chores || null,
      });
      const error = await saveAssignments(this.store, next);
      if (error) this.problem = this.t("chores.lists.failed", { error });
      else this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  render() {
    const { store, t } = this;
    const family = this.owner === "family";
    const member = store.members.find((m) => m.id === this.owner);
    const now = assignments(store);
    const calendarOwners = new Map(now.calendars.map((c) => [c.entity_id, calendarOwner(c)]));
    const listOwners = new Map(now.reminders.map((l) => [l.entity_id, (l.member_id ?? "family") as Owner]));
    const calendars = calendarEntities(store);
    const lists = todoEntities(store, this.targets);
    const pick = (set: "calendars" | "reminders", e: NamedEntity, hint: string | undefined, extra: unknown = nothing) => html`<div class="pick-row">
      <input
        type="checkbox"
        id=${`${set}-${e.entity_id}`}
        .checked=${this[set].has(e.entity_id)}
        @change=${(ev: Event) => this.toggle(set, e.entity_id, (ev.target as HTMLInputElement).checked)}
      />
      <label class="pick-row__name" for=${`${set}-${e.entity_id}`}>${shortName(e.name)}</label>
      ${hint ? html`<span class="pick-row__hint">${hint}</span>` : nothing} ${extra}
    </div>`;
    return html`<fp-sheet .heading=${family ? t("settings.sheet_family") : t("settings.sheet_member", { name: member?.name ?? "" })} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${t(family ? "settings.sheet_family_help" : "settings.sheet_member_help")}</p>
        <div class="pick-group">
          <h3>📅 ${t(family ? "settings.shared_calendars" : "settings.calendars")}</h3>
          ${calendars.length === 0 ? html`<p class="help-text">${t("calendar.calendars_none")}</p>` : nothing}
          ${calendars.map((c) =>
            pick(
              "calendars",
              c,
              this.elsewhere(calendarOwners.get(c.entity_id)),
              family && this.calendars.has(c.entity_id)
                ? html`<div class="pick-row__opts">
                    <label class="check-row">
                      <input
                        type="checkbox"
                        .checked=${this.holidays.has(c.entity_id)}
                        @change=${(ev: Event) => this.toggle("holidays", c.entity_id, (ev.target as HTMLInputElement).checked)}
                      />
                      ${t("calendar.calendar_holidays")}
                    </label>
                  </div>`
                : nothing
            )
          )}
        </div>
        <div class="pick-group">
          <h3>🔔 ${t(family ? "settings.family_reminders" : "settings.reminders")}</h3>
          ${!this.targets
            ? html`<p class="help-text">${t("common.loading")}</p>`
            : lists.length === 0
              ? html`<p class="help-text">${t("reminders.no_lists")}</p>`
              : lists.map((l) => pick("reminders", l, this.elsewhere(listOwners.get(l.entity_id))))}
        </div>
        ${family
          ? nothing
          : html`<label class="field">
              <span class="field__label">✅ ${t("settings.chores")}</span>
              <span class="help-text">${t("settings.chores_help")}</span>
              <select class="pick-select" @change=${(e: Event) => (this.chores = (e.target as HTMLSelectElement).value)}>
                <option value="" ?selected=${!this.chores}>${t("chores.lists.none")}</option>
                ${lists.map((l) => html`<option value=${l.entity_id} ?selected=${this.chores === l.entity_id}>${shortName(l.name)}</option>`)}
              </select>
            </label>`}
        ${this.problem ? html`<p class="error-text" role="alert">${this.problem}</p>` : nothing}
        ${store.error ? html`<p class="error-text" role="alert">${t("family.error", { message: store.error })}</p>` : nothing}
        <button class="btn btn--primary" ?disabled=${this.busy}>${t(this.busy ? "settings.saving" : "settings.save")}</button>
      </form>
    </fp-sheet>`;
  }
}

/** Calendars and lists that could be assigned by their names – tick and take over. Fires "closed". */
export class ProposalSheet extends StoreElement {
  targets?: SyncTargets;
  @state() private found: Proposal[] = [];
  @state() private skipped = new Set<string>();
  @state() private busy = false;
  @state() private problem?: string;

  static styles = [base, calendarStyles, settingsStyles, css`:host { display: contents; }`];

  connectedCallback(): void {
    super.connectedCallback();
    const store = this.store;
    this.found = proposals(calendarEntities(store), todoEntities(store, this.targets), assignments(store), store.members);
  }

  private ownerName(owner: Owner): string {
    if (owner === "family") return this.t("settings.family");
    if (owner === "holidays") return this.t("settings.holidays");
    return this.store.members.find((m) => m.id === owner)?.name ?? "";
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    this.busy = true;
    this.problem = undefined;
    try {
      const accepted = this.found.filter((p) => !this.skipped.has(p.kind + p.entity_id));
      const error = await saveAssignments(this.store, applyProposals(assignments(this.store), accepted));
      if (error) this.problem = this.t("chores.lists.failed", { error });
      else this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  render() {
    const t = this.t;
    const groups: [Proposal["kind"], string][] = [
      ["calendar", "📅 " + t("settings.calendars")],
      ["reminders", "🔔 " + t("settings.reminders")],
      ["chores", "✅ " + t("settings.chores")],
    ];
    const count = this.found.length - this.skipped.size;
    return html`<fp-sheet .heading=${t("settings.proposals_title")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${t("settings.proposals_help")}</p>
        ${groups.map(([kind, title]) => {
          const items = this.found.filter((p) => p.kind === kind);
          if (!items.length) return nothing;
          return html`<div class="pick-group">
            <h3>${title}</h3>
            ${items.map((p) => {
              const key = p.kind + p.entity_id;
              return html`<div class="pick-row">
                <input
                  type="checkbox"
                  id=${key}
                  .checked=${!this.skipped.has(key)}
                  @change=${(ev: Event) => {
                    const next = new Set(this.skipped);
                    if ((ev.target as HTMLInputElement).checked) next.delete(key);
                    else next.add(key);
                    this.skipped = next;
                  }}
                />
                <label class="pick-row__name" for=${key}>${shortName(p.name)}</label>
                <span class="pick-row__hint">→ ${this.ownerName(p.owner)}</span>
              </div>`;
            })}
          </div>`;
        })}
        ${this.problem ? html`<p class="error-text" role="alert">${this.problem}</p>` : nothing}
        <button class="btn btn--primary" ?disabled=${this.busy || count === 0}>${t("settings.proposals_apply", { n: count })}</button>
      </form>
    </fp-sheet>`;
  }
}
