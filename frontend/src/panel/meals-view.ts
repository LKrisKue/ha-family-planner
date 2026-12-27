import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";
import { addDays, isoDate, startOfWeek } from "../lib/dates.ts";
import { describeWeekdays } from "../lib/chores.ts";
import { lunchDay, NO_LUNCH_AWAY } from "../lib/kita.ts";
import { combineIngredients, missingIngredients, scaleIngredients, SLOTS, type Slot } from "../lib/meals.ts";
import {
  icon,
  mdiCart,
  mdiCheck,
  mdiChevronLeft,
  mdiChevronRight,
  mdiContentCopy,
  mdiPlus,
  mdiTimerOutline,
} from "../shared/icons.ts";
import type { Ingredient, LunchAway, PlanEntry, Recipe } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { mealsStyles } from "../styles/meals.ts";
import { StoreElement } from "./store-element.ts";

type View = "plan" | "recipes" | "boxes";
const VIEW_KEY = "family_planner.meals_view";

/** One sheet at a time */
export type MealSheet =
  | { type: "slot"; date: string; slot: Slot; entry?: PlanEntry }
  | { type: "detail"; id: string; servings?: number | null }
  | { type: "editor"; id: string | null }
  | { type: "shopping"; ingredients: Ingredient[] }
  | { type: "lunch-away" };

const readView = (): View => {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    return v === "recipes" || v === "boxes" ? v : "plan";
  } catch {
    return "plan";
  }
};

/** Essen: week plan and recipes. */
export class MealsView extends StoreElement {
  @property({ type: Boolean }) wide = false;
  @state() private view: View = readView();
  @state() private weekStart = startOfWeek(new Date());
  @state() private sheet?: MealSheet;
  @state() private message?: string;
  @state() private query = "";
  @state() private onlyFavorites = false;
  private messageTimer?: number;

  static styles = [base, calendarStyles, mealsStyles, css`:host { display: block; }`];

  private setView(view: View): void {
    this.view = view;
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch {
      // Only remembered until reload
    }
  }

  private say(message: string): void {
    this.message = message;
    clearInterval(this.messageTimer);
    this.messageTimer = window.setTimeout(() => (this.message = undefined), 4000);
  }

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  // ─── Week plan ───────────────────────────────────────────────────────────

  private entriesBetween(from: Date, days: number): PlanEntry[] {
    const a = isoDate(from);
    const b = isoDate(addDays(from, days - 1));
    return this.store.plan.filter((e) => e.date >= a && e.date <= b);
  }

  /** Not on the list yet (null = nothing to check: past, or no recipe) */
  private missingCount(entry: PlanEntry, recipe: Recipe | undefined, today: string): number | null {
    if (!recipe || entry.date < today || recipe.ingredients.length === 0) return null;
    return missingIngredients(recipe, entry.servings, this.store.shopping).length;
  }

  private listStatus(missing: number | null) {
    if (missing === null) return nothing;
    return missing === 0
      ? html`<span class="list-status list-status--ok">${icon(mdiCheck)} ${this.t("plan.all_on_list")}</span>`
      : html`<span class="list-status">${icon(mdiCart)} ${this.t("plan.missing", { n: missing })}</span>`;
  }

  /** Ingredients of this week's recipes from today on (the past is eaten), scaled and added up */
  private weekIngredients(entries: PlanEntry[], today: string): Ingredient[] {
    return combineIngredients(
      entries
        .filter((e) => e.date >= today && this.store.recipe(e.recipe_id))
        .map((e) => {
          const r = this.store.recipe(e.recipe_id)!;
          return scaleIngredients(r.ingredients, r.servings, e.servings ?? r.servings);
        })
    );
  }

  private async copyLastWeek(): Promise<void> {
    try {
      const n = await this.store.copyWeek(isoDate(addDays(this.weekStart, -7)), isoDate(this.weekStart));
      this.say(n ? this.t("plan.copied", { n }) : this.t("plan.copy_nothing"));
    } catch {
      // The store shows the error
    }
  }

  /** "Mittags in der Kita: Mo–Fr · Ändern" – or an offer to set it up */
  private lunchAwayLine(settings: LunchAway) {
    const t = this.t;
    const manage = this.store.canManage;
    const open = () => (this.sheet = { type: "lunch-away" });
    if (!settings.weekdays.length) {
      return manage ? html`<button type="button" class="link-btn kita-line" @click=${open}>🏫 ${t("plan.kita_setup")}</button>` : nothing;
    }
    const days = describeWeekdays(settings.weekdays, this.language);
    return html`<p class="kita-line">
      🏫 ${t("plan.kita_days", { days })}
      ${manage ? html`<button type="button" class="link-btn" @click=${open}>${t("plan.kita_change")}</button>` : nothing}
    </p>`;
  }

  private planView() {
    const t = this.t;
    const today = isoDate(new Date());
    const thisWeek = startOfWeek(new Date());
    const days = Array.from({ length: 7 }, (_, i) => addDays(this.weekStart, i));
    const entries = this.entriesBetween(this.weekStart, 7);
    const previous = this.entriesBetween(addDays(this.weekStart, -7), 7);
    const dayLabel = new Intl.DateTimeFormat(this.language, { weekday: "long" });
    const dateLabel = new Intl.DateTimeFormat(this.language, { day: "numeric", month: "numeric" });
    const weekLabel = t("plan.week_of", { date: new Intl.DateTimeFormat(this.language, { day: "numeric", month: "long" }).format(this.weekStart) });
    const at = (date: string, slot: Slot) => entries.find((e) => e.date === date && e.slot === slot);
    const lunchSettings = this.store.data?.family.lunch_away ?? NO_LUNCH_AWAY;
    const weekEvents = lunchSettings.weekdays.length ? this.store.knownEvents(this.weekStart, addDays(this.weekStart, 7)) : [];
    const kita = (day: Date) => lunchDay(day, weekEvents, lunchSettings);
    const open = (date: string, slot: Slot) => (this.sheet = { type: "slot", date, slot, entry: at(date, slot) });

    const grid = html`<div class="week-grid" role="table" aria-label=${weekLabel}>
      <div class="week-grid__corner" role="columnheader"></div>
      ${days.map((day) => {
        const date = isoDate(day);
        return html`<div role="columnheader" class="week-grid__day ${date === today ? "week-grid__day--today" : ""} ${date < today ? "week-grid__day--past" : ""}">
          <strong>${dayLabel.format(day)}</strong><span>${dateLabel.format(day)}</span>
          ${date === today ? html`<span class="badge">${t("plan.today")}</span>` : nothing}
          ${kita(day).closed ? html`<span class="kita-note">${kita(day).closed}</span>` : nothing}
        </div>`;
      })}
      ${SLOTS.map((slot) => {
        const slotName = t(`plan.slot.${slot}`);
        return html`<div role="rowheader" class="week-grid__slot">${slotName}</div>
          ${days.map((day) => {
            const date = isoDate(day);
            const entry = at(date, slot);
            const recipe = this.store.recipe(entry?.recipe_id);
            const day_ = slot === "lunch" ? kita(day) : { away: false, closed: null };
            const classes = [
              "week-cell",
              entry ? "week-cell--filled" : "week-cell--empty",
              !entry && day_.away ? "week-cell--away" : "",
              !entry && day_.closed ? "week-cell--closed" : "",
              date === today ? "week-cell--today" : "",
              date < today ? "week-cell--past" : "",
            ].join(" ");
            const label = entry ? `${dayLabel.format(day)}, ${slotName}: ${entry.title}` : `${dayLabel.format(day)}: ${t("plan.plan_slot", { slot: slotName })}`;
            return html`<button type="button" role="cell" class=${classes} aria-label=${label} @click=${() => open(date, slot)}>
              ${entry
                ? html`<span class="week-cell__emoji" aria-hidden="true">${recipe?.emoji ?? "🍽️"}</span>
                    <span class="week-cell__title">${entry.title}</span>
                    <span class="week-cell__meta">
                      ${recipe ? html`<span>${t("recipes.servings_count", { n: entry.servings ?? recipe.servings })}</span>` : nothing}
                      ${this.listStatus(this.missingCount(entry, recipe, today))}
                    </span>`
                : day_.away
                  ? html`<span class="kita-slot">🏫 ${t("plan.kita")}</span>`
                  : day_.closed
                    ? html`${icon(mdiPlus)}<span class="kita-slot kita-slot--closed">${t("plan.kita_closed")}</span>`
                    : icon(mdiPlus)}
            </button>`;
          })}`;
      })}
    </div>`;

    const list = html`<ol class="day-list">
      ${days.map((day) => {
        const date = isoDate(day);
        return html`<li class="day ${date === today ? "day--today" : ""} ${date < today ? "day--past" : ""}">
          <h3 class="day__head">
            <span>${dayLabel.format(day)}</span><span class="day__date">${dateLabel.format(day)}</span>
            ${date === today ? html`<span class="badge">${t("plan.today")}</span>` : nothing}
            ${kita(day).closed ? html`<span class="kita-note">${kita(day).closed}</span>` : nothing}
          </h3>
          ${SLOTS.map((slot) => {
            const entry = at(date, slot);
            const recipe = this.store.recipe(entry?.recipe_id);
            const slotName = t(`plan.slot.${slot}`);
            const day_ = slot === "lunch" ? kita(day) : { away: false, closed: null };
            return html`<button
              type="button"
              class="slot ${entry ? "" : "slot--empty"} ${!entry && day_.away ? "slot--away" : ""} ${!entry && day_.closed ? "slot--closed" : ""}"
              @click=${() => open(date, slot)}
            >
              <span class="slot__label">${slotName}</span>
              ${!entry && day_.away
                ? html`<span class="slot__meal slot__meal--empty">🏫 ${t("plan.kita")}</span>`
                : !entry && day_.closed
                  ? html`<span class="slot__meal slot__meal--empty">${icon(mdiPlus)} ${t("plan.kita_closed_plan")}</span>`
                  : entry
                ? html`<span class="slot__meal">
                    <span class="slot__emoji" aria-hidden="true">${recipe?.emoji ?? "🍽️"}</span>
                    <span class="slot__text"><span class="slot__title">${entry.title}</span>${this.listStatus(this.missingCount(entry, recipe, today))}</span>
                  </span>`
                : html`<span class="slot__meal slot__meal--empty">${icon(mdiPlus)} ${t("plan.plan_slot", { slot: slotName })}</span>`}
            </button>`;
          })}
        </li>`;
      })}
    </ol>`;

    return html`<div class="stack">
      <div class="week-nav">
        <button type="button" class="icon-btn" aria-label=${t("plan.prev_week")} @click=${() => (this.weekStart = addDays(this.weekStart, -7))}>${icon(mdiChevronLeft)}</button>
        <div class="week-nav__label">
          <strong>${weekLabel}</strong>
          ${isoDate(this.weekStart) === isoDate(thisWeek)
            ? nothing
            : html`<button type="button" class="link-btn" @click=${() => (this.weekStart = thisWeek)}>${t("plan.this_week")}</button>`}
        </div>
        <button type="button" class="icon-btn" aria-label=${t("plan.next_week")} @click=${() => (this.weekStart = addDays(this.weekStart, 7))}>${icon(mdiChevronRight)}</button>
      </div>
      ${this.lunchAwayLine(lunchSettings)}
      ${this.wide ? grid : list}
      <div class="btn-row">
        <button type="button" class="btn" @click=${() => (this.sheet = { type: "shopping", ingredients: this.weekIngredients(entries, today) })}>
          ${icon(mdiCart)} ${t("plan.week_to_shopping")}
        </button>
        ${previous.length > 0 && isoDate(days[6]) >= today
          ? html`<button type="button" class="btn btn--quiet" @click=${this.copyLastWeek}>${icon(mdiContentCopy)} ${t("plan.copy_last_week")}</button>`
          : nothing}
      </div>
    </div>`;
  }

  // ─── Recipes ─────────────────────────────────────────────────────────────

  private recipesView() {
    const t = this.t;
    const recipes = this.store.recipes;
    if (recipes.length === 0) {
      return html`<div class="placeholder placeholder--compact">
        <span class="placeholder__icon tile--meals" aria-hidden="true">📖</span>
        <h2>${t("recipes.empty_title")}</h2>
        <p>${t("recipes.empty_text")}</p>
        <button type="button" class="btn btn--primary" @click=${() => (this.sheet = { type: "editor", id: null })}>${icon(mdiPlus)} ${t("recipes.new")}</button>
      </div>`;
    }
    const q = this.query.trim().toLowerCase();
    const matches = recipes
      .filter((r) => (!q || r.title.toLowerCase().includes(q)) && (!this.onlyFavorites || r.is_favorite))
      .sort((a, b) => Number(b.is_favorite) - Number(a.is_favorite) || a.title.localeCompare(b.title));
    return html`<div class="stack">
      <div class="shopping-input">
        <input class="input" type="search" .value=${this.query} placeholder=${t("recipes.search")} aria-label=${t("recipes.search")} @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)} />
        <button type="button" class="icon-btn icon-btn--primary" aria-label=${t("recipes.new")} @click=${() => (this.sheet = { type: "editor", id: null })}>${icon(mdiPlus)}</button>
      </div>
      <div class="segments segments--inline" role="radiogroup" aria-label=${t("recipes.filter.all")}>
        ${[false, true].map(
          (fav) => html`<label class="segment">
            <input type="radio" name="recipe-filter" .checked=${this.onlyFavorites === fav} @change=${() => (this.onlyFavorites = fav)} />
            <span>${fav ? `❤️ ${t("recipes.filter.favorites")}` : t("recipes.filter.all")}</span>
          </label>`
        )}
      </div>
      ${matches.length === 0
        ? html`<p class="help-text">${this.onlyFavorites && !q ? t("recipes.no_favorites") : t("recipes.none_found", { query: this.query })}</p>`
        : nothing}
      <ul class="recipe-grid">
        ${repeat(
          matches,
          (r) => r.id,
          (r) => html`<li>
            <button type="button" class="recipe-card" @click=${() => (this.sheet = { type: "detail", id: r.id })}>
              <span class="recipe-card__emoji" aria-hidden="true">${r.emoji}</span>
              ${r.is_favorite ? html`<span class="recipe-card__heart" aria-label=${t("recipes.filter.favorites")}>❤️</span>` : nothing}
              <span class="recipe-card__title">${r.title}</span>
              ${r.prep_minutes ? html`<span class="recipe-card__meta">${icon(mdiTimerOutline)} ${t("recipes.minutes", { n: r.prep_minutes })}</span>` : nothing}
            </button>
          </li>`
        )}
      </ul>
    </div>`;
  }

  render() {
    const t = this.t;
    const store = this.store;
    return html`<div class="stack stack--wide">
        <header class="page-head"><h1>${t("meals.title")}</h1></header>
        <div class="segments" role="radiogroup" aria-label=${t("meals.title")}>
          ${(["plan", "recipes", "boxes"] as const).map(
            (v) => html`<label class="segment">
              <input type="radio" name="meals-view" .checked=${this.view === v} @change=${() => this.setView(v)} />
              <span>${t(`meals.view.${v}`)}</span>
            </label>`
          )}
        </div>
        ${this.message ? html`<div class="notice" role="status"><p>${this.message}</p></div>` : nothing}
        ${store.error
          ? html`<div class="notice notice--error" role="alert">
              <p>${t("recipes.error")} (${store.error})</p>
              <button type="button" class="btn btn--small" @click=${() => store.dismissError()}>${t("common.ok")}</button>
            </div>`
          : nothing}
        ${this.view === "plan"
          ? this.planView()
          : this.view === "recipes"
            ? this.recipesView()
            : html`<fp-lunchbox-view
                .store=${store}
                .t=${t}
                ?wide=${this.wide}
                @open-sheet=${(e: CustomEvent<MealSheet>) => (this.sheet = e.detail)}
                @message=${(e: CustomEvent<string>) => this.say(e.detail)}
              ></fp-lunchbox-view>`}
      </div>
      ${this.sheetElement()}`;
  }

  /** The open sheet; a new element per sheet so its fields start fresh */
  private sheetElement() {
    const sheet = this.sheet;
    if (!sheet) return nothing;
    const store = this.store;
    const t = this.t;
    const events = {
      open: (e: CustomEvent<MealSheet>) => (this.sheet = e.detail),
      message: (e: CustomEvent<string>) => this.say(e.detail),
      closed: () => (this.sheet = undefined),
    };
    let element;
    if (sheet.type === "slot") {
      element = html`<fp-plan-slot-sheet .store=${store} .t=${t} .date=${sheet.date} .slot=${sheet.slot} .entry=${sheet.entry} @open-sheet=${events.open} @message=${events.message} @closed=${events.closed}></fp-plan-slot-sheet>`;
    } else if (sheet.type === "detail") {
      element = html`<fp-recipe-detail .store=${store} .t=${t} .recipeId=${sheet.id} .initialServings=${sheet.servings ?? null} @open-sheet=${events.open} @message=${events.message} @closed=${events.closed}></fp-recipe-detail>`;
    } else if (sheet.type === "editor") {
      element = html`<fp-recipe-editor .store=${store} .t=${t} .recipeId=${sheet.id} @open-sheet=${events.open} @message=${events.message} @closed=${events.closed}></fp-recipe-editor>`;
    } else if (sheet.type === "lunch-away") {
      element = html`<fp-lunch-away-sheet .store=${store} .t=${t} @closed=${events.closed}></fp-lunch-away-sheet>`;
    } else {
      element = html`<fp-to-shopping-sheet .store=${store} .t=${t} .ingredients=${sheet.ingredients} @open-sheet=${events.open} @message=${events.message} @closed=${events.closed}></fp-to-shopping-sheet>`;
    }
    // A new sheet object = a fresh element; redraws while it is open keep its state
    return keyed(sheet, element);
  }
}
