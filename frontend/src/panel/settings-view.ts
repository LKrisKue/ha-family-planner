import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { describeWeekdays } from "../lib/chores.ts";
import { isOpenMeteo, pickWeather } from "../lib/weather.ts";
import {
  applyProposals,
  calendarRole,
  groupBySource,
  listRole,
  proposalRole,
  proposals,
  setCalendarRole,
  setListRole,
  shortName,
  type Assignments,
  type NamedEntity,
  type Proposal,
  type Source,
} from "../lib/owners.ts";
import type { NotifyTargets, SyncTargets } from "../shared/types.ts";
import type { PlannerStore } from "../shared/store.ts";
import { base } from "../styles/base.ts";
import { settingsStyles } from "../styles/settings.ts";
import { StoreElement } from "./store-element.ts";

interface Entity extends NamedEntity {
  integration: string | null;
}

/** Calendars of Home Assistant the planner can show (not its own) */
function calendarEntities(store: PlannerStore): Entity[] {
  const own = store.data?.own_calendar;
  const registry = (store.hass as unknown as { entities?: Record<string, { platform?: string }> } | undefined)?.entities ?? {};
  return Object.values(store.hass?.states ?? {})
    .filter((s) => s.entity_id.startsWith("calendar.") && s.entity_id !== own)
    .map((s) => ({
      entity_id: s.entity_id,
      name: String(s.attributes.friendly_name ?? s.entity_id),
      integration: registry[s.entity_id]?.platform ?? null,
    }))
    .sort((a, b) => shortName(a.name).localeCompare(shortName(b.name)));
}

function listEntities(targets?: SyncTargets): Entity[] {
  return [...(targets?.lists ?? [])].sort((a, b) => shortName(a.name).localeCompare(shortName(b.name)));
}

function assignments(store: PlannerStore): Assignments {
  const family = store.data?.family;
  return { calendars: family?.calendars ?? [], reminders: family?.reminder_lists ?? [], chores: family?.chore_lists ?? [] };
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * All calendars and to-do lists in one list, grouped by where they come from
 * (an iCloud account, Bring!, Home Assistant), each with one choice: who it is for.
 * Adults only; every change is saved right away.
 */
export class SettingsView extends StoreElement {
  @state() private targets?: SyncTargets;
  @state() private saving?: string;
  @state() private problem?: { entity: string; text: string };
  @state() private kitaOpen = false;
  @state() private notify?: NotifyTargets;
  /** Result of a test or the preview sent now */
  @state() private notice?: { key: string; text: string };

  static styles = [base, settingsStyles, css`:host { display: block; }`];

  connectedCallback(): void {
    super.connectedCallback();
    this.loadTargets();
  }

  private loadNotify(): void {
    this.store
      .notifyTargets()
      .then((targets) => (this.notify = targets))
      .catch(() => {});
  }

  private loadTargets(): void {
    if (!this.store.canManage) return;
    this.loadNotify();
    this.store
      .syncTargets()
      .then((targets) => (this.targets = targets))
      .catch(() => {});
  }

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  /** Saves what changed; the chore list's first transfer error, if any */
  private async saveAssignments(next: Assignments): Promise<string | undefined> {
    const store = this.store;
    const now = assignments(store);
    if (!same(now.calendars, next.calendars)) await store.saveCalendars(next.calendars);
    if (!same(now.reminders, next.reminders)) await store.setReminderLists(next.reminders);
    if (!same(now.chores, next.chores)) {
      const answer = await store.setChoreLists(next.chores);
      const error = Object.values(answer?.errors ?? {})[0];
      return error ? this.t("chores.lists.failed", { error }) : undefined;
    }
    return undefined;
  }

  private async run(entity: string, work: () => Promise<string | undefined | null>): Promise<void> {
    this.saving = entity;
    this.problem = undefined;
    try {
      const error = await work();
      if (error) this.problem = { entity, text: error };
    } catch {
      // The store shows the error
    } finally {
      this.saving = undefined;
    }
  }

  private setCalendar(entity: string, role: string): Promise<void> {
    return this.run(entity, () => this.saveAssignments(setCalendarRole(assignments(this.store), entity, role)));
  }

  private setList(entity: string, role: string): Promise<void> {
    return this.run(entity, async () => {
      const store = this.store;
      const shopping = store.data?.family.shopping_sync ?? null;
      if (role === "shopping" || shopping === entity) {
        const answer = await store.setShoppingSync(role === "shopping" ? entity : null);
        this.loadTargets();
        if (answer?.error) return this.t("settings.shopping_failed", { error: answer.error });
      }
      return this.saveAssignments(setListRole(assignments(store), entity, role === "shopping" ? "off" : role));
    });
  }

  private applyAll(found: Proposal[]): Promise<void> {
    return this.run("all", () => this.saveAssignments(applyProposals(assignments(this.store), found)));
  }

  private sourceHead(source: Source) {
    const t = this.t;
    const [emoji, label] =
      source.kind === "icloud"
        ? ["☁️", "iCloud"]
        : source.kind === "caldav"
          ? ["☁️", t("settings.source_caldav")]
          : source.kind === "bring"
            ? ["🛒", "Bring!"]
            : ["🏠", "Home Assistant"];
    return html`<h3 class="source">
      <span aria-hidden="true">${emoji}</span><span class="source__label">${label}</span>
      ${source.account ? html`<span class="source__account">${source.account}</span>` : nothing}
    </h3>`;
  }

  private row(e: Entity, role: string, options: [string, string][], suggestion: Proposal | undefined, change: (role: string) => void) {
    const t = this.t;
    const busy = this.saving === e.entity_id || this.saving === "all";
    const proposed = suggestion ? options.find(([value]) => value === proposalRole(suggestion))?.[1] : undefined;
    return html`<li class="assign-item ${role === "off" ? "assign-item--off" : ""}">
      <div class="assign-item__name">
        <span title=${e.entity_id}>${shortName(e.name)}</span>
        ${proposed
          ? html`<button type="button" class="suggest" ?disabled=${busy} @click=${() => change(proposalRole(suggestion!))}>
              ${t("settings.suggestion", { what: proposed })}
            </button>`
          : nothing}
        ${this.problem?.entity === e.entity_id ? html`<span class="error-text" role="alert">${this.problem.text}</span>` : nothing}
      </div>
      <select
        class="role-select"
        aria-label=${t("settings.role_for", { name: shortName(e.name) })}
        ?disabled=${busy}
        @change=${(ev: Event) => change((ev.target as HTMLSelectElement).value)}
      >
        ${options.map(([value, label]) => html`<option value=${value} ?selected=${value === role}>${label}</option>`)}
      </select>
    </li>`;
  }

  private notifySection() {
    const { store, t } = this;
    const targets = this.notify;
    const devices = targets?.devices ?? [];
    const deviceName = (service: string) => devices.find((d) => d.service === service)?.name ?? service;
    const preview = store.data?.family.weekly_preview ?? { enabled: false, weekday: 7, time: "18:00" };
    const chosen = store.data?.family.notify ?? {};
    const weekdays = [1, 2, 3, 4, 5, 6, 7];
    const dayName = (d: number) => new Intl.DateTimeFormat(this.language, { weekday: "long" }).format(new Date(2024, 0, d)); // 1.1.2024 was a Monday
    const setPreview = (change: Partial<typeof preview>) => {
      const next = { ...preview, ...change };
      this.run("preview", async () => {
        await store.setWeeklyPreview(next.enabled, next.weekday, next.time);
        return undefined;
      });
    };
    const noticeFor = (key: string) =>
      this.notice?.key === key ? html`<span class="help-text notice-line" role="status">${this.notice.text}</span>` : nothing;
    return html`<section class="settings-section" aria-labelledby="settings-notify">
      <h2 id="settings-notify">🔔 ${t("settings.notify")}</h2>
      <p class="help-text">${t("settings.notify_help")}</p>
      ${!targets
        ? html`<p class="help-text">${t("common.loading")}</p>`
        : html`<ul class="assign-items">
            ${store.members.map((m) => {
              const info = targets.members[m.id] ?? { auto: [], services: [] };
              const value = m.id in chosen ? (chosen[m.id].length ? chosen[m.id][0] : "none") : "";
              const auto = info.auto.length ? info.auto.map(deviceName).join(", ") : t("settings.notify_auto_none");
              return html`<li class="assign-item">
                <div class="assign-item__name">
                  <span>${m.name}</span>
                  ${info.services.length
                    ? html`<button
                        type="button"
                        class="suggest"
                        ?disabled=${this.saving === `test-${m.id}`}
                        @click=${() =>
                          this.run(`test-${m.id}`, async () => {
                            const answer = await store.testNotify(m.id);
                            this.notice = { key: m.id, text: t("settings.notify_sent", { devices: (answer?.services ?? []).map(deviceName).join(", ") }) };
                            return undefined;
                          })}
                      >
                        ${t("settings.notify_test")}
                      </button>`
                    : nothing}
                  ${noticeFor(m.id)}
                </div>
                <select
                  class="role-select"
                  aria-label=${t("settings.notify_for", { name: m.name })}
                  ?disabled=${this.saving === `notify-${m.id}`}
                  @change=${(ev: Event) => {
                    const v = (ev.target as HTMLSelectElement).value;
                    this.run(`notify-${m.id}`, async () => {
                      await store.setNotify(m.id, v === "" ? null : v === "none" ? [] : [v]);
                      this.loadNotify();
                      return undefined;
                    });
                  }}
                >
                  <option value="" ?selected=${value === ""}>${t("settings.notify_auto", { devices: auto })}</option>
                  ${devices.map((d) => html`<option value=${d.service} ?selected=${value === d.service}>${d.name}</option>`)}
                  <option value="none" ?selected=${value === "none"}>${t("settings.notify_none")}</option>
                </select>
              </li>`;
            })}
            <li class="assign-item assign-item--stack">
              <label class="check-row">
                <input type="checkbox" .checked=${preview.enabled} ?disabled=${this.saving === "preview"} @change=${(e: Event) => setPreview({ enabled: (e.target as HTMLInputElement).checked })} />
                <span>${t("settings.preview")}</span>
              </label>
              <span class="help-text">${t("settings.preview_help")}</span>
              ${preview.enabled
                ? html`<div class="preview-when">
                    <select class="role-select" aria-label=${t("settings.preview_day")} @change=${(e: Event) => setPreview({ weekday: Number((e.target as HTMLSelectElement).value) })}>
                      ${weekdays.map((d) => html`<option value=${d} ?selected=${preview.weekday === d}>${dayName(d)}</option>`)}
                    </select>
                    <input
                      class="input input--short"
                      type="time"
                      step="900"
                      aria-label=${t("settings.preview_time")}
                      .value=${preview.time}
                      @change=${(e: Event) => {
                        const v = (e.target as HTMLInputElement).value;
                        if (/^\d{2}:\d{2}$/.test(v)) setPreview({ time: v });
                      }}
                    />
                  </div>`
                : nothing}
              <button
                type="button"
                class="btn btn--small"
                ?disabled=${this.saving === "preview-send"}
                @click=${() =>
                  this.run("preview-send", async () => {
                    const answer = await store.sendPreview();
                    this.notice = {
                      key: "preview",
                      text: answer?.services.length ? t("settings.notify_sent", { devices: answer.services.map(deviceName).join(", ") }) : t("settings.preview_nobody"),
                    };
                    return undefined;
                  })}
              >
                ${t("settings.preview_now")}
              </button>
              ${noticeFor("preview")}
            </li>
          </ul>`}
    </section>`;
  }

  private weatherSection() {
    const { store, t } = this;
    const states = store.hass?.states ?? {};
    const weather = Object.values(states)
      .filter((s) => s.entity_id.startsWith("weather."))
      .sort((a, b) => a.entity_id.localeCompare(b.entity_id));
    const chosen = store.data?.family.weather ?? null;
    const shown = pickWeather(states, chosen);
    const label = (s: (typeof weather)[number]) => {
      const name = String(s.attributes.friendly_name ?? s.entity_id);
      return isOpenMeteo(s) ? `${name} (Open-Meteo)` : name;
    };
    const auto = weather.find((s) => s.entity_id === pickWeather(states, null));
    return html`<section class="settings-section" aria-labelledby="settings-weather">
      <h2 id="settings-weather">🌤️ ${t("settings.weather")}</h2>
      <p class="help-text">${t("settings.weather_help")}</p>
      ${weather.length === 0
        ? html`<p class="help-text">${t("settings.weather_none")}</p>`
        : html`<ul class="assign-items">
            <li class="assign-item">
              <div class="assign-item__name">
                <span>${t("settings.weather_start")}</span>
                ${shown && !weather.some((s) => s.entity_id === shown && isOpenMeteo(s))
                  ? html`<span class="help-text">${t("settings.weather_not_open_meteo")}</span>`
                  : nothing}
                ${this.problem?.entity === "weather" ? html`<span class="error-text" role="alert">${this.problem.text}</span>` : nothing}
              </div>
              <select
                class="role-select"
                aria-label=${t("settings.weather_start")}
                ?disabled=${this.saving === "weather"}
                @change=${(ev: Event) => {
                  const value = (ev.target as HTMLSelectElement).value;
                  this.run("weather", async () => {
                    await store.setWeather(value || null);
                    return undefined;
                  });
                }}
              >
                <option value="" ?selected=${!chosen}>${t("settings.weather_auto", { name: auto ? label(auto) : "–" })}</option>
                ${weather.map((s) => html`<option value=${s.entity_id} ?selected=${chosen === s.entity_id}>${label(s)}</option>`)}
              </select>
            </li>
          </ul>`}
    </section>`;
  }

  render() {
    const { store, t } = this;
    if (!store.canManage) return html`<p class="notice">${t("settings.adults_only")}</p>`;
    const members = store.members;
    const now = assignments(store);
    const shopping = store.data?.family.shopping_sync ?? null;
    const calendars = calendarEntities(store);
    const lists = listEntities(this.targets);
    const found = this.targets
      ? proposals(
          calendars,
          lists.filter((l) => l.entity_id !== shopping && l.integration !== "bring"),
          now,
          members
        )
      : [];
    const suggestionFor = new Map(found.map((p) => [p.entity_id, p]));

    const calendarOptions: [string, string][] = [
      ["off", t("settings.role_off")],
      ["family", t("settings.role_family")],
      ...members.map((m): [string, string] => [m.id, m.name]),
      ["holidays", t("settings.role_holidays")],
    ];
    const listOptions = (e: Entity): [string, string][] => [
      ["off", t("settings.role_unused")],
      ["r:family", t("settings.role_reminders", { name: t("settings.everyone") })],
      ...members.map((m): [string, string] => [`r:${m.id}`, t("settings.role_reminders", { name: m.name })]),
      ...members.map((m): [string, string] => [`c:${m.id}`, t("settings.role_chores", { name: m.name })]),
      ["shopping", e.integration === "bring" ? t("settings.role_shopping_bring") : t("settings.role_shopping")],
    ];
    const kita = store.data?.family.lunch_away?.weekdays ?? [];

    return html`<div class="stack stack--wide settings">
        <header class="page-head">
          <h1>${t("settings.title")}</h1>
        </header>
        <p class="help-text">${t("settings.intro")}</p>
        ${found.length
          ? html`<div class="notice hint">
              <p>${t("settings.proposals_hint", { n: found.length })}</p>
              <button type="button" class="btn btn--small" ?disabled=${!!this.saving} @click=${() => this.applyAll(found)}>
                ${t("settings.proposals_apply_all")}
              </button>
            </div>`
          : nothing}

        <section class="settings-section" aria-labelledby="settings-calendars">
          <h2 id="settings-calendars">📅 ${t("settings.calendars")}</h2>
          <p class="help-text">${t("settings.calendars_help")}</p>
          ${calendars.length === 0 ? html`<p class="help-text">${t("calendar.calendars_none")}</p>` : nothing}
          ${groupBySource(calendars).map(
            (g) => html`${this.sourceHead(g.source)}
              <ul class="assign-items">
                ${g.items.map((c) =>
                  this.row(c, calendarRole(c.entity_id, now), calendarOptions, suggestionFor.get(c.entity_id), (role) => this.setCalendar(c.entity_id, role))
                )}
              </ul>`
          )}
        </section>

        <section class="settings-section" aria-labelledby="settings-lists">
          <h2 id="settings-lists">📝 ${t("settings.lists")}</h2>
          <p class="help-text">${t("settings.lists_help")}</p>
          ${!this.targets
            ? html`<p class="help-text">${t("common.loading")}</p>`
            : lists.length === 0
              ? html`<p class="help-text">${t("reminders.no_lists")}</p>`
              : groupBySource(lists).map(
                  (g) => html`${this.sourceHead(g.source)}
                    <ul class="assign-items">
                      ${g.items.map((l) =>
                        this.row(l, listRole(l.entity_id, now, shopping), listOptions(l), suggestionFor.get(l.entity_id), (role) => this.setList(l.entity_id, role))
                      )}
                    </ul>`
                )}
          ${this.targets?.error ? html`<p class="error-text" role="alert">${t("settings.shopping_failed", { error: this.targets.error })}</p>` : nothing}
        </section>

        ${this.notifySection()}
        ${this.weatherSection()}

        <section class="settings-section" aria-labelledby="settings-kita">
          <h2 id="settings-kita">🏫 ${t("settings.kita")}</h2>
          <ul class="assign-items">
            <li class="assign-item">
              <div class="assign-item__name">
                <span>${kita.length ? describeWeekdays(kita, this.language) : t("settings.off")}</span>
                <span class="help-text">${t("settings.kita_help")}</span>
              </div>
              <button type="button" class="btn btn--small" @click=${() => (this.kitaOpen = true)}>${t("settings.change")}</button>
            </li>
          </ul>
        </section>
        ${store.error ? html`<p class="error-text" role="alert">${t("family.error", { message: store.error })}</p>` : nothing}
      </div>
      ${this.kitaOpen ? html`<fp-lunch-away-sheet .store=${store} .t=${t} @closed=${() => (this.kitaOpen = false)}></fp-lunch-away-sheet>` : nothing}`;
  }
}
