import { categoryEmoji, categoryKey, EVENT_CATEGORIES, overlapKeys } from "../lib/categories.ts";
import { css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { colorHex } from "../lib/constants.ts";
import { addDays, isoDate, parseIsoDate, startOfDay, startOfMonth, startOfWeek } from "../lib/dates.ts";
import { groupByDay, isNow, onDay, sortOccurrences, timeLabel, type Occurrence } from "../lib/events.ts";
import {
  icon,
  mdiAccountGroup,
  mdiCalendarCheck,
  mdiChevronLeft,
  mdiChevronRight,
  mdiFilterVariant,
  mdiMapMarker,
  mdiPlus,
} from "../shared/icons.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { StoreElement } from "./store-element.ts";

type View = "list" | "week" | "month";
const ALL = "all";
const LIST_STEP = 30;
const MAX_BARS = 3;
const VIEW_KEY = "family_planner.calendar_view";
/** Remembered per device: the wall tablet may show holidays, a phone not */
const HOLIDAYS_KEY = "family_planner.calendar_holidays";

const ONLY_OWN_KEY = "family_planner.calendar_only_own";
/** Hidden categories, per device */
const CATEGORIES_KEY = "family_planner.calendar_hidden_categories";

const readHiddenCategories = (): Set<string> => {
  try {
    return new Set(JSON.parse(localStorage.getItem(CATEGORIES_KEY) ?? "[]") as string[]);
  } catch {
    return new Set();
  }
};

const readOnlyOwn = (): boolean => {
  try {
    return localStorage.getItem(ONLY_OWN_KEY) === "1";
  } catch {
    return false;
  }
};

const readHolidays = (): boolean => {
  try {
    return localStorage.getItem(HOLIDAYS_KEY) !== "hidden";
  } catch {
    return true;
  }
};

const readView = (): View => {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    return v === "week" || v === "month" ? v : "list";
  } catch {
    return "list";
  }
};

/** Kalender: every chosen Home Assistant calendar in one list, week or month, filtered by person. */
export class CalendarView extends StoreElement {
  /** Wide panel: week as seven columns */
  @property({ type: Boolean }) wide = false;
  @state() private view: View = readView();
  @state() private filter = ALL;
  @state() private showHolidays = readHolidays();
  /** With a person chosen: only their events, without the whole family's */
  @state() private onlyOwn = readOnlyOwn();
  @state() private hiddenCategories = readHiddenCategories();
  @state() private filtersOpen = false;
  @state() private listDays = LIST_STEP;
  @state() private weekStart = startOfWeek(new Date());
  @state() private month = startOfMonth(new Date());
  @state() private selected = isoDate(new Date());
  @state() private editing?: { occurrence?: Occurrence; date?: string };
  @state() private showing?: Occurrence;
  @state() private now = new Date();
  private timer?: number;

  static styles = [
    base,
    calendarStyles,
    css`
      :host { display: block; }
      .head-actions { display: flex; gap: var(--sp-2); }
      .hint { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-3); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    // "Jetzt" and today's highlight move on by themselves
    this.timer = window.setInterval(() => (this.now = new Date()), 60_000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  private get range(): [Date, Date] {
    const today = startOfDay(new Date());
    if (this.view === "list") return [today, addDays(today, this.listDays)];
    if (this.view === "week") return [this.weekStart, addDays(this.weekStart, 7)];
    const gridStart = startOfWeek(this.month);
    return [gridStart, addDays(gridStart, 42)];
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    const [from, to] = this.range;
    this.store.loadCalendar(from, to);
    // Paging on to the next week or month should be instant too
    if (this.view === "week") this.store.prefetchCalendar(to, addDays(to, 7));
    if (this.view === "month") {
      const next = startOfWeek(new Date(this.month.getFullYear(), this.month.getMonth() + 1, 1));
      this.store.prefetchCalendar(next, addDays(next, 42));
    }
  }

  private setView(view: View): void {
    this.view = view;
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch {
      // Only remembered until reload
    }
  }

  /** Someone's calendar = their events plus the whole family's */
  private visible(o: Occurrence): boolean {
    if (o.holiday && !this.showHolidays) return false;
    if (!o.holiday && !o.birthday && this.hiddenCategories.has(categoryKey(o))) return false;
    if (this.filter !== ALL && this.onlyOwn) return o.memberIds.includes(this.filter);
    return this.filter === ALL || o.memberIds.length === 0 || o.memberIds.includes(this.filter);
  }

  private setOnlyOwn(only: boolean): void {
    this.onlyOwn = only;
    try {
      localStorage.setItem(ONLY_OWN_KEY, only ? "1" : "0");
    } catch {
      // Only until reload
    }
  }

  private toggleCategory(key: string, show: boolean): void {
    const next = new Set(this.hiddenCategories);
    if (show) next.delete(key);
    else next.add(key);
    this.hiddenCategories = next;
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify([...next]));
    } catch {
      // Only until reload
    }
  }

  private setShowHolidays(show: boolean): void {
    this.showHolidays = show;
    try {
      localStorage.setItem(HOLIDAYS_KEY, show ? "shown" : "hidden");
    } catch {
      // Only until reload
    }
  }

  private get occurrences(): Occurrence[] {
    const window = this.store.calendar;
    if (!window) return [];
    return window.items.filter((o) => this.visible(o));
  }

  private dayTitle(day: Date): string {
    const t = this.t;
    const label = new Intl.DateTimeFormat(this.store.hass?.language ?? "de", { weekday: "long", day: "numeric", month: "long" }).format(day);
    const today = startOfDay(new Date());
    if (isoDate(day) === isoDate(today)) return `${t("calendar.today")}, ${label}`;
    if (isoDate(day) === isoDate(addDays(today, 1))) return `${t("calendar.tomorrow")}, ${label}`;
    return label;
  }

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  // ─── Pieces ──────────────────────────────────────────────────────────────

  private row(o: Occurrence, day: Date, compact = false, overlaps?: Set<string>) {
    const t = this.t;
    const people = o.memberIds.map((id) => this.store.member(id)).filter((m) => m !== undefined);
    const color = o.holiday ? undefined : people[0] ? colorHex(people[0].color) : undefined;
    // "Jetzt" only on today's entry, not on every day of a multi-day event
    const happening = isNow(o, this.now) && isoDate(day) === isoDate(this.now);
    const source = this.store.calendarSources().find((s) => s.entityId === o.entityId);
    const classes = ["event", o.own ? "" : "event--feed", o.holiday ? "event--holiday" : "", o.birthday ? "event--birthday" : "", happening ? "event--now" : "", compact ? "event--compact" : ""]
      .filter(Boolean)
      .join(" ");
    return html`<li>
      <button
        type="button"
        class=${classes}
        style=${color ? `--event-color:${color}` : ""}
        @click=${() => (o.own ? (this.editing = { occurrence: o }) : (this.showing = o))}
      >
        <span class="event__time">${happening ? html`<span class="event__now">${t("calendar.now")}</span>` : timeLabel(o, day, t, this.language)}</span>
        <span class="event__main">
          <span class="event__title">${categoryEmoji(o.category) ? html`<span aria-hidden="true">${categoryEmoji(o.category)} </span>` : nothing}${o.title}</span>
          ${o.responsibleId || overlaps?.has(o.key)
            ? html`<span class="event__flags">
                ${o.responsibleId ? html`<span class="event__flag">🚗 ${this.store.member(o.responsibleId)?.name ?? ""}</span>` : nothing}
                ${overlaps?.has(o.key)
                  ? html`<span class="event__flag event__flag--clash" title=${t("calendar.overlap")}>⚠️${compact ? html`<span class="visually-hidden"> ${t("calendar.overlap")}</span>` : ` ${t("calendar.overlap")}`}</span>`
                  : nothing}
              </span>`
            : nothing}
          ${!compact && o.location ? html`<span class="event__meta">${icon(mdiMapMarker)} ${o.location}</span>` : nothing}
          ${!compact && !o.own && source && !source.memberId && !o.holiday ? html`<span class="event__calendar">${source.name}</span>` : nothing}
        </span>
        ${!compact && people.length
          ? html`<span class="event__people">${people.slice(0, 3).map((m) => html`<fp-avatar .member=${m} size="xs"></fp-avatar>`)}</span>`
          : nothing}
      </button>
    </li>`;
  }

  private dayList(day: Date, items: Occurrence[], compact = false) {
    if (!items.length) return html`<p class="help-text">${this.t("calendar.empty_day")}</p>`;
    const overlaps = overlapKeys(items);
    return html`<ul class="event-list">${repeat(items, (o) => o.key, (o) => this.row(o, day, compact, overlaps))}</ul>`;
  }

  private nav(label: string, prev: () => void, next: () => void, isCurrent: boolean, toCurrent: () => void) {
    const t = this.t;
    return html`<div class="week-nav">
      <button type="button" class="icon-btn" aria-label=${t("calendar.prev")} @click=${prev}>${icon(mdiChevronLeft)}</button>
      <div class="week-nav__label">
        <strong>${label}</strong>
        ${isCurrent ? nothing : html`<button type="button" class="link-btn" @click=${toCurrent}>${t("calendar.back_today")}</button>`}
      </div>
      <button type="button" class="icon-btn" aria-label=${t("calendar.next")} @click=${next}>${icon(mdiChevronRight)}</button>
    </div>`;
  }

  private listView(occurrences: Occurrence[]) {
    const t = this.t;
    const today = startOfDay(new Date());
    const todayIso = isoDate(today);
    // Today always shows; other days only when something is on
    const days = groupByDay(occurrences, today, this.listDays).filter((g) => g.date === todayIso || g.items.length > 0);
    return html`<div class="stack stack--wide">
      ${days.map((g) => html`<section class="group"><h2 class="group__title">${this.dayTitle(g.day)}</h2>${this.dayList(g.day, g.items)}</section>`)}
      ${days.length === 1 && days[0].items.length === 0 && !this.store.calendar?.loading
        ? html`<p class="help-text">${t("calendar.empty_list")}</p>`
        : nothing}
      <button type="button" class="btn btn--quiet" @click=${() => (this.listDays += LIST_STEP)}>${t("calendar.more")}</button>
    </div>`;
  }

  private weekView(occurrences: Occurrence[], wide: boolean) {
    const t = this.t;
    const todayIso = isoDate(new Date());
    const label = t("calendar.week_of", { date: new Intl.DateTimeFormat(this.language, { day: "numeric", month: "long" }).format(this.weekStart) });
    return html`<div class="stack">
      ${this.nav(
        label,
        () => (this.weekStart = addDays(this.weekStart, -7)),
        () => (this.weekStart = addDays(this.weekStart, 7)),
        isoDate(this.weekStart) === isoDate(startOfWeek(new Date())),
        () => (this.weekStart = startOfWeek(new Date()))
      )}
      <div class=${wide ? "week-columns" : "stack stack--wide"}>
        ${groupByDay(occurrences, this.weekStart, 7).map(
          (g) => html`<section class="week-col ${g.date === todayIso ? "week-col--today" : ""}">
            <header class="week-col__head">
              <h2 class="group__title">
                ${wide ? new Intl.DateTimeFormat(this.language, { weekday: "short", day: "numeric" }).format(g.day) : this.dayTitle(g.day)}
              </h2>
              ${wide
                ? html`<button type="button" class="icon-btn icon-btn--small" aria-label=${t("calendar.new")} @click=${() => (this.editing = { date: g.date })}>
                    ${icon(mdiPlus)}
                  </button>`
                : nothing}
            </header>
            ${this.dayList(g.day, g.items, wide)}
          </section>`
        )}
      </div>
    </div>`;
  }

  private monthView(occurrences: Occurrence[]) {
    const t = this.t;
    const month = this.month;
    const today = isoDate(new Date());
    const gridStart = startOfWeek(month);
    const days = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
    const weekdays = days.slice(0, 7).map((d) => new Intl.DateTimeFormat(this.language, { weekday: "short" }).format(d));
    const colorOf = (o: Occurrence) => {
      const m = this.store.member(o.memberIds[0]);
      return m && !o.holiday ? `--event-color:${colorHex(m.color)}` : "";
    };
    const selectedDay = parseIsoDate(this.selected);
    return html`<div class="stack">
      ${this.nav(
        new Intl.DateTimeFormat(this.language, { month: "long", year: "numeric" }).format(month),
        () => (this.month = new Date(month.getFullYear(), month.getMonth() - 1, 1)),
        () => (this.month = new Date(month.getFullYear(), month.getMonth() + 1, 1)),
        isoDate(month) === isoDate(startOfMonth(new Date())),
        () => {
          this.month = startOfMonth(new Date());
          this.selected = today;
        }
      )}
      <div class="month" role="grid" aria-label=${new Intl.DateTimeFormat(this.language, { month: "long", year: "numeric" }).format(month)}>
        ${weekdays.map((w) => html`<div class="month__weekday" role="columnheader">${w}</div>`)}
        ${days.map((day) => {
          const date = isoDate(day);
          const items = sortOccurrences(occurrences.filter((o) => onDay(o, day)));
          const classes = [
            "month__day",
            items.some((o) => o.holiday) ? "month__day--holiday" : "",
            day.getMonth() !== month.getMonth() ? "month__day--outside" : "",
            date === today ? "month__day--today" : "",
            date === this.selected ? "month__day--selected" : "",
          ]
            .filter(Boolean)
            .join(" ");
          const label = `${new Intl.DateTimeFormat(this.language, { weekday: "long", day: "numeric", month: "long" }).format(day)}: ${
            items.length ? items.map((o) => o.title).join(", ") : t("calendar.empty_day")
          }`;
          return html`<button type="button" role="gridcell" class=${classes} aria-pressed=${date === this.selected ? "true" : "false"} aria-label=${label} @click=${() => (this.selected = date)}>
            <span class="month__number">${day.getDate()}</span>
            <span class="month__bars" aria-hidden="true">
              ${items.slice(0, MAX_BARS).map((o) => html`<span class="month__bar ${o.holiday ? "month__bar--holiday" : ""}" style=${colorOf(o)}>${o.title}</span>`)}
              ${items.length > MAX_BARS ? html`<span class="month__more">+${items.length - MAX_BARS}</span>` : nothing}
            </span>
          </button>`;
        })}
      </div>
      <section class="group">
        <h2 class="group__title">${this.dayTitle(selectedDay)}</h2>
        ${this.dayList(selectedDay, groupByDay(occurrences, selectedDay, 1)[0].items)}
      </section>
    </div>`;
  }

  private detailSheet() {
    const o = this.showing;
    if (!o) return nothing;
    const t = this.t;
    const source = this.store.calendarSources().find((s) => s.entityId === o.entityId);
    const day = startOfDay(o.start);
    const date = new Intl.DateTimeFormat(this.language, { weekday: "long", day: "numeric", month: "long" }).format(o.start);
    return html`<fp-sheet .heading=${o.title} .closeLabel=${t("common.close")} @closed=${() => (this.showing = undefined)}>
      <div class="detail">
        <p class="detail__line">${icon(mdiCalendarCheck)}<span>${date}, ${timeLabel(o, day, t, this.language)}</span></p>
        ${o.location ? html`<p class="detail__line">${icon(mdiMapMarker)}<span class="detail__text">${o.location}</span></p>` : nothing}
        ${o.description ? html`<p class="detail__text">${o.description}</p>` : nothing}
        <p class="help-text">${t("calendar.read_only", { name: source?.name ?? o.entityId })}</p>
      </div>
    </fp-sheet>`;
  }

  render() {
    const hasHolidays = !!this.store.data?.family.calendars.some((c) => c.holidays);
    const filtered = (hasHolidays && !this.showHolidays) || (this.filter !== ALL && this.onlyOwn) || this.hiddenCategories.size > 0;
    const t = this.t;
    const store = this.store;
    const occurrences = this.occurrences;
    const wide = this.wide;
    const window = store.calendar;
    const chosen = store.data?.family.calendars.length ?? 0;
    const failedNames = (window?.failed ?? []).map((id) => store.calendarSources().find((s) => s.entityId === id)?.name ?? id);

    return html`
      <div class="stack stack--wide">
        <header class="page-head">
          <h1>${t("calendar.title")}</h1>
          <div class="head-actions">
            <button type="button" class="icon-btn icon-btn--primary" aria-label=${t("calendar.new")} @click=${() => (this.editing = { date: this.view === "month" ? this.selected : undefined })}>
              ${icon(mdiPlus)}
            </button>
          </div>
        </header>

        ${chosen === 0 && store.canManage
          ? html`<div class="notice hint">
              <p>${t("calendar.setup_hint")}</p>
              <button type="button" class="btn btn--small" @click=${() => this.openPage("einstellungen")}>${t("calendar.setup")}</button>
            </div>`
          : nothing}

        <div class="cal-toolbar">
          <div class="person-pills" role="group" aria-label=${t("calendar.field.who")}>
            <button type="button" class="person-pill" aria-pressed=${this.filter === ALL ? "true" : "false"} @click=${() => (this.filter = ALL)}>
              <span class="person-pill__all" aria-hidden="true">${icon(mdiAccountGroup)}</span>
              <span>${t("calendar.filter_all")}</span>
            </button>
            ${store.members.map(
              (m) => html`<button type="button" class="person-pill" aria-pressed=${this.filter === m.id ? "true" : "false"} @click=${() => (this.filter = m.id)}>
                <fp-avatar .member=${m} size="xs"></fp-avatar>
                <span>${m.name}</span>
              </button>`
            )}
          </div>
          <div class="cal-toolbar__row">
            <div class="segments segments--compact" role="radiogroup" aria-label=${t("calendar.title")}>
              ${(["list", "week", "month"] as const).map(
                (v) => html`<label class="segment">
                  <input type="radio" name="calendar-view" .checked=${this.view === v} @change=${() => this.setView(v)} />
                  <span>${t(`calendar.view.${v}`)}</span>
                </label>`
              )}
            </div>
            <button
              type="button"
              class="icon-btn filter-btn ${filtered ? "filter-btn--active" : ""}"
              aria-expanded=${this.filtersOpen ? "true" : "false"}
              aria-label=${t(filtered ? "calendar.filters_active" : "calendar.filters")}
              @click=${() => (this.filtersOpen = !this.filtersOpen)}
            >
              ${icon(mdiFilterVariant)}
            </button>
          </div>
          ${this.filtersOpen
            ? html`<div class="cal-filters">
                ${this.filter !== ALL
                  ? html`<label class="check-row">
                      <input type="checkbox" .checked=${this.onlyOwn} @change=${(e: Event) => this.setOnlyOwn((e.target as HTMLInputElement).checked)} />
                      <span>${t("calendar.only_own", { name: store.member(this.filter)?.name ?? "" })}</span>
                    </label>`
                  : html`<p class="help-text">${t("calendar.only_own_hint")}</p>`}
                ${hasHolidays && !(this.filter !== ALL && this.onlyOwn)
                  ? html`<label class="check-row">
                      <input type="checkbox" .checked=${this.showHolidays} @change=${(e: Event) => this.setShowHolidays((e.target as HTMLInputElement).checked)} />
                      <span>${t("calendar.show_holidays")}</span>
                    </label>`
                  : nothing}
                <fieldset class="cal-filters__cats">
                  <legend class="field__label">${t("calendar.field.category")}</legend>
                  <div class="segments segments--wrap">
                    ${[...EVENT_CATEGORIES, "none"].map(
                      (c) => html`<label class="segment">
                        <input type="checkbox" .checked=${!this.hiddenCategories.has(c)} @change=${(e: Event) => this.toggleCategory(c, (e.target as HTMLInputElement).checked)} />
                        <span>${c === "none" ? t("calendar.category.none") : `${categoryEmoji(c)} ${t(`calendar.category.${c}`)}`}</span>
                      </label>`
                    )}
                  </div>
                </fieldset>
              </div>`
            : nothing}
        </div>

        ${store.error
          ? html`<div class="notice notice--error" role="alert">
              <p>${t("calendar.error")} (${store.error})</p>
              <button type="button" class="btn btn--small" @click=${() => store.dismissError()}>${t("common.ok")}</button>
            </div>`
          : nothing}
        ${failedNames.length ? html`<p class="help-text" role="status">${t("calendar.failed", { names: failedNames.join(", ") })}</p>` : nothing}
        ${window?.loading && !window.items.length ? html`<p class="help-text" role="status">${t("calendar.loading")}</p>` : nothing}

        ${this.view === "list" ? this.listView(occurrences) : this.view === "week" ? this.weekView(occurrences, wide) : this.monthView(occurrences)}
      </div>
      ${this.editing
        ? html`<fp-event-editor
            .store=${store}
            .t=${t}
            .occurrence=${this.editing.occurrence}
            .date=${this.editing.date}
            .memberId=${this.filter === ALL ? null : this.filter}
            @closed=${() => (this.editing = undefined)}
          ></fp-event-editor>`
        : nothing}
      ${this.detailSheet()}
    `;
  }
}
