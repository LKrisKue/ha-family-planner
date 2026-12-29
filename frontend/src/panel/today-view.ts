import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { colorHex } from "../lib/constants.ts";
import { addDays, isoDate, startOfDay } from "../lib/dates.ts";
import { isNow, onDay, sortOccurrences, timeLabel, type Occurrence } from "../lib/events.ts";
import { categoryEmoji } from "../lib/shopping.ts";
import { SLOTS } from "../lib/meals.ts";
import { occurrencesOn } from "../lib/chores.ts";
import { boxesOn, itemParts, mergeRows, packingDay, planFor } from "../lib/lunchbox.ts";
import { closedReason, lunchDay, NO_LUNCH_AWAY } from "../lib/kita.ts";
import { upcoming } from "../lib/birthdays.ts";
import { birthdayLine, inDays } from "./birthdays.ts";
import {
  icon,
  mdiBellOutline,
  mdiBroom,
  mdiCalendarMonth,
  mdiCart,
  mdiCheck,
  mdiCog,
  mdiChevronRight,
  mdiFoodApple,
  mdiSilverwareForkKnife,
} from "../shared/icons.ts";
import type { Member } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { homeStyles } from "../styles/home.ts";
import { StoreElement } from "./store-element.ts";

const MAX_ITEMS = 10;
const MAX_CHORES = 8;
const MAX_REMINDERS = 6;

/** Home Assistant's weather conditions → a picture a child understands */
const WEATHER_EMOJI: Record<string, string> = {
  "clear-night": "🌙",
  cloudy: "☁️",
  exceptional: "⚠️",
  fog: "🌫️",
  hail: "🧊",
  lightning: "🌩️",
  "lightning-rainy": "⛈️",
  partlycloudy: "⛅",
  pouring: "🌧️",
  rainy: "🌦️",
  snowy: "❄️",
  "snowy-rainy": "🌨️",
  sunny: "☀️",
  windy: "💨",
  "windy-variant": "💨",
};

interface ForecastDay {
  datetime: string;
  temperature?: number;
  templow?: number;
}

function greetingKey(hour: number): string {
  if (hour < 11) return "greeting.morning";
  if (hour < 18) return "greeting.day";
  return "greeting.evening";
}

/** Heute: the family's start page – also made to hang on the kitchen wall. */
export class TodayView extends StoreElement {
  @state() private now = new Date();
  @state() private forecast?: ForecastDay[];
  private timer?: number;
  private unsubscribeForecast?: Promise<() => void>;
  private forecastEntity?: string;

  static styles = [
    base,
    calendarStyles,
    homeStyles,
    css`
      :host { display: block; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = window.setInterval(() => (this.now = new Date()), 30_000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
    this.stopForecast();
  }

  /** The first weather entity of Home Assistant (e.g. the DWD integration) */
  private get weatherEntity(): string | undefined {
    const states = this.store.hass?.states ?? {};
    return Object.keys(states).filter((id) => id.startsWith("weather.")).sort()[0];
  }

  private stopForecast(): void {
    this.unsubscribeForecast?.then((stop) => stop()).catch(() => {});
    this.unsubscribeForecast = undefined;
    this.forecastEntity = undefined;
  }

  /** Daily forecast for today's low and high (Home Assistant pushes updates) */
  private ensureForecast(entityId: string | undefined): void {
    const hass = this.store.hass;
    if (!hass || entityId === this.forecastEntity) return;
    this.stopForecast();
    if (!entityId) return;
    this.forecastEntity = entityId;
    this.unsubscribeForecast = hass.connection.subscribeMessage<{ forecast: ForecastDay[] }>(
      (msg) => (this.forecast = msg.forecast),
      { type: "weather/subscribe_forecast", entity_id: entityId, forecast_type: "daily" }
    );
    this.unsubscribeForecast.catch(() => (this.forecast = undefined));
  }

  protected willUpdate(): void {
    // Today and tomorrow from all calendars
    const today = startOfDay(this.now);
    this.store.loadCalendar(today, addDays(today, 2));
    this.ensureForecast(this.weatherEntity);
  }

  private go(path: "kalender" | "einkauf" | "essen" | "aufgaben" | "familie"): void {
    this.dispatchEvent(new CustomEvent("navigate", { detail: path, bubbles: true, composed: true }));
  }

  private weather() {
    const id = this.weatherEntity;
    const state = id ? this.store.hass?.states?.[id] : undefined;
    if (!state || state.state === "unavailable" || state.state === "unknown") return nothing;
    const temperature = state.attributes.temperature as number | undefined;
    const unit = (state.attributes.temperature_unit as string | undefined) ?? "°";
    const today = this.forecast?.find((f) => isoDate(new Date(f.datetime)) === isoDate(this.now)) ?? this.forecast?.[0];
    const hass = this.store.hass as unknown as { formatEntityState?: (s: unknown) => string } | undefined;
    const label = hass?.formatEntityState?.(state) ?? state.state;
    const round = (n: number) => Math.round(n);
    return html`
      <p class="weather" title=${label}>
        <span aria-hidden="true">${WEATHER_EMOJI[state.state] ?? "🌡️"}</span>
        ${temperature !== undefined ? html`<strong>${round(temperature)}${unit.startsWith("°") ? "°" : ` ${unit}`}</strong>` : nothing}
        <span>${label}</span>
      </p>
      ${today?.temperature !== undefined && today.templow !== undefined
        ? html`<p class="weather__range">${this.t("home.weather_range", { min: round(today.templow), max: round(today.temperature) })}</p>`
        : nothing}
    `;
  }

  private agenda(items: Occurrence[], day: Date, empty: string) {
    const t = this.t;
    const language = this.store.hass?.language ?? "de";
    if (!items.length) return html`<p class="panel__empty">${empty}</p>`;
    return html`<ul class="agenda">
      ${items.map((o) => {
        const person = this.store.member(o.memberIds[0]);
        const happening = isNow(o, this.now) && isoDate(day) === isoDate(this.now);
        return html`<li
          class="agenda__item ${happening ? "agenda__item--now" : ""} ${o.holiday ? "agenda__item--holiday" : ""}"
          style=${person && !o.holiday ? `--event-color:${colorHex(person.color)}` : ""}
        >
          <span class="agenda__when">
            ${o.allDay ? t("calendar.all_day") : timeLabel(o, day, t, language).split(" – ")[0]}
            ${happening ? html`<small>${t("calendar.now")}</small>` : nothing}
          </span>
          <span class="agenda__what">
            <strong>${o.title}</strong>
            ${o.location ? html`<span>${o.location}</span>` : nothing}
          </span>
          ${person ? html`<fp-avatar .member=${person} size="s"></fp-avatar>` : html`<span></span>`}
        </li>`;
      })}
    </ul>`;
  }

  render() {
    const t = this.t;
    const store = this.store;
    const language = store.hass?.language ?? "de";
    const now = this.now;
    const today = startOfDay(now);
    const tomorrow = addDays(today, 1);
    const all = store.calendar?.items ?? [];
    const todays = sortOccurrences(all.filter((o) => onDay(o, today)));
    // In the evening, tomorrow matters more than what is over
    const evening = now.getHours() >= 17;
    const tomorrows = sortOccurrences(all.filter((o) => onDay(o, tomorrow)));
    const open = store.shopping.filter((i) => !i.checked).sort((a, b) => a.created_at.localeCompare(b.created_at));
    const active = store.active;
    const todayIso = isoDate(now);
    const meals = SLOTS.flatMap((slot) => {
      const entry = store.plan.find((e) => e.date === todayIso && e.slot === slot);
      return entry ? [{ slot, entry, recipe: store.recipe(entry.recipe_id) }] : [];
    });
    const lunchSettings = store.data?.family.lunch_away ?? NO_LUNCH_AWAY;
    const kitaLunch =
      lunchSettings.weekdays.length > 0 &&
      !meals.some((m) => m.slot === "lunch") &&
      lunchDay(now, store.knownEvents(startOfDay(now), addDays(startOfDay(now), 1)), lunchSettings).away;

    return html`<div class="home">
      <header class="home-head">
        <div class="home-head__hello">
          <h1>${active ? t(greetingKey(now.getHours()), { name: active.name }) : t("greeting.anonymous")}</h1>
          <p>${new Intl.DateTimeFormat(language, { weekday: "long", day: "numeric", month: "long" }).format(now)}</p>
        </div>
        <div class="home-head__now">
          <time class="clock" datetime=${now.toISOString()}>
            ${new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit" }).format(now)}
          </time>
          ${this.weather()}
        </div>
      </header>

      <div class="family-row family-row--compact" role="group" aria-label=${t("switcher.title")}>
        ${store.members.map(
          (m) => html`<button type="button" class="family-row__btn" aria-pressed=${active?.id === m.id ? "true" : "false"} @click=${() => store.setActive(m.id)}>
            <fp-avatar .member=${m} size="m" ?active=${active?.id === m.id}></fp-avatar>
            <span>${m.name}</span>
          </button>`
        )}
      </div>

      <div class="home-grid">
        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--calendar" aria-hidden="true">${icon(mdiCalendarMonth)}</span>
            <h2>${t("home.today")}</h2>
            ${todays.length ? html`<span class="count-chip">${t("home.events_count", { n: todays.length })}</span>` : nothing}
          </header>
          ${this.agenda(todays, today, t("home.nothing_today"))}
          ${evening
            ? html`<h3 class="group__title">${t("home.tomorrow")}</h3>
                ${this.agenda(tomorrows, tomorrow, t("home.nothing_tomorrow"))}`
            : nothing}
          <button type="button" class="panel__more" @click=${() => this.go("kalender")}>${t("home.to_calendar")} ${icon(mdiChevronRight)}</button>
        </section>

        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--meals" aria-hidden="true">${icon(mdiSilverwareForkKnife)}</span>
            <h2>${t("home.meals")}</h2>
          </header>
          ${meals.length === 0 && !kitaLunch
            ? html`<p class="panel__empty">${t("home.no_meals")}</p>`
            : html`<ul class="agenda">
                ${kitaLunch
                  ? html`<li class="agenda__item agenda__item--meal">
                      <span class="agenda__when">${t("plan.slot.lunch")}</span>
                      <span class="agenda__what"><strong>${t("plan.kita")}</strong></span>
                      <span class="agenda__emoji" aria-hidden="true">🏫</span>
                    </li>`
                  : nothing}
                ${meals.map(
                  ({ slot, entry, recipe }) => html`<li class="agenda__item agenda__item--meal">
                    <span class="agenda__when">${t(`plan.slot.${slot}`)}</span>
                    <span class="agenda__what">
                      <strong>${entry.title}</strong>
                      ${recipe ? html`<span>${t("recipes.servings_count", { n: entry.servings ?? recipe.servings })}</span>` : nothing}
                    </span>
                    <span class="agenda__emoji" aria-hidden="true">${recipe?.emoji ?? "🍽️"}</span>
                  </li>`
                )}
              </ul>`}
          <button type="button" class="panel__more" @click=${() => this.go("essen")}>${t("home.to_meals")} ${icon(mdiChevronRight)}</button>
        </section>

        ${this.remindersPanel(now)} ${this.birthdaysPanel(now)} ${this.choresPanel(isoDate(today))} ${this.boxesPanel(now)}

        <section class="panel">
          <header class="panel__head">
            <span class="panel__icon tile--shopping" aria-hidden="true">${icon(mdiCart)}</span>
            <h2>${t("home.shopping")}</h2>
            ${open.length ? html`<span class="count-chip">${t("shopping.open_count", { n: open.length })}</span>` : nothing}
          </header>
          ${open.length === 0
            ? html`<p class="panel__empty">${t("home.list_empty")}</p>`
            : html`<ul class="tag-list">
                ${open.slice(0, MAX_ITEMS).map((i) => html`<li class="tag"><span aria-hidden="true">${categoryEmoji(i.category)}</span>${i.name}</li>`)}
                ${open.length > MAX_ITEMS ? html`<li class="tag tag--more">+${open.length - MAX_ITEMS}</li>` : nothing}
              </ul>`}
          <button type="button" class="panel__more" @click=${() => this.go("einkauf")}>${t("home.to_list")} ${icon(mdiChevronRight)}</button>
        </section>
      </div>
    </div>`;
  }

  /** The whole family's chores of today – the wall shows everyone's */
  private choresPanel(today: string) {
    const t = this.t;
    const store = this.store;
    const list = occurrencesOn(today, store.chores, store.completions, new Set(store.members.map((m) => m.id)), true);
    const done = list.filter((o) => o.completion).length;
    return html`<section class="panel">
      <header class="panel__head">
        <span class="panel__icon tile--chores" aria-hidden="true">${icon(mdiBroom)}</span>
        <h2>${t("home.chores")}</h2>
        ${list.length ? html`<span class="count-chip">${done}/${list.length}</span>` : nothing}
      </header>
      ${list.length === 0
        ? html`<p class="panel__empty">${t("home.no_chores")}</p>`
        : html`<ul class="checklist">
            ${list.slice(0, MAX_CHORES).map((o) => {
              const who = store.member(o.completion?.completed_by ?? o.assigneeId);
              const isDone = !!o.completion;
              return html`<li>
                <button
                  type="button"
                  class="checklist__row ${isDone ? "checklist__row--done" : ""}"
                  aria-pressed=${isDone ? "true" : "false"}
                  aria-label=${t(isDone ? "chores.uncheck" : "chores.check", { title: o.chore.title })}
                  @click=${() => store.setDone(o.chore, o.date, !isDone, o.assigneeId).catch(() => {})}
                >
                  <span class="checklist__box" aria-hidden="true">${icon(mdiCheck)}</span>
                  <span class="checklist__emoji" aria-hidden="true">${o.chore.emoji}</span>
                  <span class="checklist__title">${o.chore.title}</span>
                  ${who ? html`<fp-avatar .member=${who} size="xs"></fp-avatar>` : html`<span class="checklist__anyone">${t("chores.anyone")}</span>`}
                </button>
              </li>`;
            })}
          </ul>`}
      <button type="button" class="panel__more" @click=${() => this.go("aufgaben")}>
        ${list.length > MAX_CHORES ? t("home.chores_more", { n: list.length }) : t("home.to_chores")} ${icon(mdiChevronRight)}
      </button>
    </section>`;
  }

  /** Kita boxes for the next packing day (in the afternoon: tomorrow) */
  private boxesPanel(now: Date) {
    const t = this.t;
    const store = this.store;
    const day = packingDay(now);
    const boxes = boxesOn(planFor(store.lunchboxPlans, day), store.lunchboxItems, day);
    if (!boxes.length) return nothing;
    const closed = closedReason(day, store.knownEvents(startOfDay(day), addDays(startOfDay(day), 1)), store.data?.family.lunch_away ?? NO_LUNCH_AWAY);
    const today = startOfDay(now);
    const label =
      isoDate(day) === isoDate(today)
        ? t("boxes.today")
        : isoDate(day) === isoDate(addDays(today, 1))
          ? t("boxes.tomorrow")
          : new Intl.DateTimeFormat(store.hass?.language ?? "de", { weekday: "long" }).format(day);
    return html`<section class="panel">
      <header class="panel__head">
        <span class="panel__icon tile--meals" aria-hidden="true">${icon(mdiFoodApple)}</span>
        <h2>${t("home.boxes")}</h2>
        <span class="count-chip">${t("home.boxes_for", { day: label })}</span>
      </header>
      ${closed
        ? html`<p class="panel__empty">${t("home.kita_closed", { name: closed })}</p>`
        : html`<ul class="mini-boxes">
        ${boxes.map(
          ({ box, rows }) => html`<li>
            <strong>${box}</strong>
            ${mergeRows(rows).map(
              (g) => html`<span class="mini-boxes__row">
                <span class="mini-boxes__who">
                  ${g.rows
                    .map((r) => store.member(r.member_id))
                    .filter((m): m is Member => !!m)
                    .map((m) => html`<fp-avatar .member=${m} size="xs"></fp-avatar>`)}
                </span>
                <span>${g.items.map((i) => itemParts(i).text).join(", ")}</span>
              </span>`
            )}
          </li>`
        )}
      </ul>`}
      <button
        type="button"
        class="panel__more"
        @click=${() => {
          try {
            localStorage.setItem("family_planner.meals_view", "boxes");
          } catch {
            // Opens the week plan instead
          }
          this.go("essen");
        }}
      >
        ${t("home.to_boxes")} ${icon(mdiChevronRight)}
      </button>
    </section>`;
  }

  @state() private reminderSettingsOpen = false;

  /** "überfällig", "heute 18:00", "morgen", "Do, 31.12." */
  private dueLabel(due: string | null | undefined, now: Date): { text: string; overdue: boolean } | null {
    if (!due) return null;
    const t = this.t;
    const language = this.store.hass?.language ?? "de";
    const dateOnly = due.length === 10;
    const at = dateOnly ? new Date(`${due}T00:00:00`) : new Date(due);
    const day = startOfDay(at);
    const today = startOfDay(now);
    const time = dateOnly ? "" : ` ${new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit" }).format(at)}`;
    const overdue = dateOnly ? day < today : at < now;
    if (overdue) return { text: t("reminders.overdue"), overdue };
    if (+day === +today) return { text: `${t("reminders.today")}${time}`, overdue };
    if (+day === +addDays(today, 1)) return { text: `${t("reminders.tomorrow")}${time}`, overdue };
    return { text: `${new Intl.DateTimeFormat(language, { weekday: "short", day: "numeric", month: "numeric" }).format(at)}${time}`, overdue };
  }

  /** iOS reminders (and other to-do lists) of the active profile and the whole family */
  private remindersPanel(now: Date) {
    const t = this.t;
    const store = this.store;
    const manage = store.canManage;
    const settings = this.reminderSettingsOpen
      ? html`<fp-reminder-settings .store=${store} .t=${t} @closed=${() => (this.reminderSettingsOpen = false)}></fp-reminder-settings>`
      : nothing;
    if (!store.reminderLists.length) {
      return manage
        ? html`<section class="panel panel--hint">
              <header class="panel__head">
                <span class="panel__icon tile--calendar" aria-hidden="true">${icon(mdiBellOutline)}</span>
                <h2>${t("reminders.title")}</h2>
              </header>
              <p class="panel__empty">${t("reminders.setup_text")}</p>
              <button type="button" class="panel__more" @click=${() => (this.reminderSettingsOpen = true)}>${t("reminders.setup")} ${icon(mdiChevronRight)}</button>
            </section>
            ${settings}`
        : nothing;
    }
    const active = store.active ?? null;
    const all = store.remindersFor(active?.id ?? null);
    const shown = all.slice(0, MAX_REMINDERS);
    return html`<section class="panel">
        <header class="panel__head">
          <span class="panel__icon tile--calendar" aria-hidden="true">${icon(mdiBellOutline)}</span>
          <h2>${active ? t("reminders.title_for", { name: active.name }) : t("reminders.title")}</h2>
          ${all.length ? html`<span class="count-chip">${all.length}</span>` : nothing}
          ${manage
            ? html`<button type="button" class="icon-btn icon-btn--small panel__action" aria-label=${t("reminders.settings")} @click=${() => (this.reminderSettingsOpen = true)}>
                ${icon(mdiCog)}
              </button>`
            : nothing}
        </header>
        ${shown.length === 0
          ? html`<p class="panel__empty">${t("reminders.none")}</p>`
          : html`<ul class="checklist">
              ${shown.map(({ entityId, item, memberId }) => {
                const due = this.dueLabel(item.due, now);
                const owner = !active && memberId ? store.member(memberId) : undefined;
                return html`<li>
                  <button
                    type="button"
                    class="checklist__row"
                    aria-label=${t("reminders.complete", { title: item.summary })}
                    @click=${() => store.completeReminder(entityId, item.uid).catch(() => {})}
                  >
                    <span class="checklist__box" aria-hidden="true">${icon(mdiCheck)}</span>
                    <span class="checklist__title">
                      ${item.summary}
                      ${due ? html`<span class="reminder-due ${due.overdue ? "reminder-due--overdue" : ""}">${due.text}</span>` : nothing}
                    </span>
                    ${owner ? html`<fp-avatar .member=${owner} size="xs"></fp-avatar>` : nothing}
                  </button>
                </li>`;
              })}
            </ul>`}
        ${all.length > shown.length ? html`<p class="panel__empty">${t("reminders.more", { n: all.length - shown.length })}</p>` : nothing}
      </section>
      ${settings}`;
  }

  /** Birthdays in the next two weeks: time for a present */
  private birthdaysPanel(now: Date) {
    const t = this.t;
    const store = this.store;
    const soon = upcoming(store.birthdays, now).filter((n) => n.days <= 14);
    if (!soon.length) return nothing;
    return html`<section class="panel">
      <header class="panel__head">
        <span class="panel__icon tile--chores" aria-hidden="true">🎂</span>
        <h2>${t("home.birthdays")}</h2>
      </header>
      <ul class="agenda">
        ${soon.slice(0, 4).map((n) => {
          const member = store.member(n.birthday.member_id);
          return html`<li class="agenda__item">
            <span class="agenda__when">${inDays(n, t)}</span>
            <span class="agenda__what"><strong>${birthdayLine(n, t)}</strong></span>
            ${member ? html`<fp-avatar .member=${member} size="xs"></fp-avatar>` : html`<span class="agenda__emoji" aria-hidden="true">🎂</span>`}
          </li>`;
        })}
      </ul>
      <button type="button" class="panel__more" @click=${() => this.go("familie")}>${t("birthdays.title")} ${icon(mdiChevronRight)}</button>
    </section>`;
  }
}
