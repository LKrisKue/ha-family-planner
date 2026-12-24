import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { isoDate, parseIsoDate } from "../lib/dates.ts";
import {
  guessRecipeEmoji,
  ingredientLine,
  ingredientsFromText,
  ingredientsToText,
  isPantryItem,
  missingIngredients,
  RECIPE_EMOJIS,
  scaleIngredients,
  sortForPlanning,
  toShoppingEntry,
  type Slot,
} from "../lib/meals.ts";
import { formatQuantity } from "../lib/quantity.ts";
import {
  icon,
  mdiCart,
  mdiCheck,
  mdiDelete,
  mdiHeart,
  mdiHeartOutline,
  mdiLink,
  mdiMinus,
  mdiOpenInNew,
  mdiPencil,
  mdiPlus,
  mdiTimerOutline,
} from "../shared/icons.ts";
import type { Ingredient, PlanEntry } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { mealsStyles } from "../styles/meals.ts";
import type { MealSheet } from "./meals-view.ts";
import { StoreElement } from "./store-element.ts";

const styles = [base, calendarStyles, mealsStyles, css`:host { display: contents; }`];

/** Base of the meal sheets: closing, switching to another sheet, short messages */
class MealSheetElement extends StoreElement {
  static styles = styles;

  protected close(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }

  protected open(sheet: MealSheet): void {
    this.dispatchEvent(new CustomEvent("open-sheet", { detail: sheet, bubbles: true, composed: true }));
  }

  protected say(message: string): void {
    this.dispatchEvent(new CustomEvent("message", { detail: message, bubbles: true, composed: true }));
  }

  protected get language(): string {
    return this.store.hass?.language ?? "de";
  }

  /** Big −/+ control for servings; easy to hit for small fingers */
  protected stepper(value: number, onChange: (n: number) => void, label: string) {
    const t = this.t;
    return html`<div class="stepper" role="group" aria-label=${label}>
      <button type="button" class="icon-btn" ?disabled=${value <= 1} aria-label=${t("recipes.fewer")} @click=${() => onChange(Math.max(1, value - 1))}>${icon(mdiMinus)}</button>
      <output class="stepper__value" aria-live="polite">${value}</output>
      <button type="button" class="icon-btn" ?disabled=${value >= 50} aria-label=${t("recipes.more")} @click=${() => onChange(Math.min(50, value + 1))}>${icon(mdiPlus)}</button>
    </div>`;
  }
}

// ─── Plan one meal ─────────────────────────────────────────────────────────

export class PlanSlotSheet extends MealSheetElement {
  @property({ attribute: false }) date = "";
  @property({ attribute: false }) slot: Slot = "dinner";
  @property({ attribute: false }) entry?: PlanEntry;
  @state() private recipeId: string | null = null;
  @state() private freeText = "";
  @state() private query = "";
  @state() private servings = 4;

  connectedCallback(): void {
    super.connectedCallback();
    this.recipeId = this.entry?.recipe_id ?? null;
    this.freeText = this.entry && !this.entry.recipe_id ? this.entry.title : "";
    this.servings = this.entry?.servings ?? this.store.recipe(this.recipeId)?.servings ?? 4;
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    const recipe = this.store.recipe(this.recipeId);
    try {
      await this.store.setPlanEntry(this.date, this.slot, recipe ? { recipeId: recipe.id, servings: this.servings } : { title: this.freeText.trim() });
      this.close();
    } catch {
      // The store shows the error
    }
  }

  render() {
    const t = this.t;
    const store = this.store;
    const day = new Intl.DateTimeFormat(this.language, { weekday: "long", day: "numeric", month: "long" }).format(parseIsoDate(this.date));
    const recipe = store.recipe(this.recipeId);
    const q = this.query.trim().toLowerCase();
    const matches = sortForPlanning(store.recipes.filter((r) => !q || r.title.toLowerCase().includes(q)));
    const shortDate = new Intl.DateTimeFormat(this.language, { day: "numeric", month: "numeric" });
    const planned = store.recipe(this.entry?.recipe_id);
    const missing = planned && this.entry ? missingIngredients(planned, this.entry.servings, store.shopping) : [];
    const ready = !!recipe || !!this.freeText.trim();

    return html`<fp-sheet .heading=${t("plan.sheet_title", { day, slot: t(`plan.slot.${this.slot}`) })} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${store.recipes.length
          ? html`<fieldset class="field">
              <legend class="field__label">${t("plan.pick_recipe")}</legend>
              ${store.recipes.length > 6
                ? html`<input class="input" type="search" .value=${this.query} placeholder=${t("plan.search")} aria-label=${t("plan.search")} @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)} />`
                : nothing}
              <div class="pick-list">
                ${matches.map(
                  (r) => html`<label class="pick-option">
                    <input
                      type="radio"
                      name="recipe"
                      .checked=${this.recipeId === r.id}
                      @change=${() => {
                        this.recipeId = r.id;
                        this.freeText = "";
                        if (!this.entry?.servings) this.servings = r.servings;
                      }}
                    />
                    <span>
                      <span class="pick-option__emoji" aria-hidden="true">${r.emoji}</span>
                      <span class="pick-option__text">
                        ${r.title}
                        <small>${r.is_favorite ? "❤️ " : ""}${r.last_planned_on ? t("plan.last_planned", { date: shortDate.format(parseIsoDate(r.last_planned_on)) }) : t("plan.never_planned")}</small>
                      </span>
                    </span>
                  </label>`
                )}
              </div>
            </fieldset>`
          : html`<p class="help-text">${t("plan.no_recipes")}</p>`}
        ${recipe
          ? html`<div class="field"><span class="field__label">${t("plan.servings")}</span>${this.stepper(this.servings, (n) => (this.servings = n), t("plan.servings"))}</div>`
          : nothing}
        <label class="field">
          <span class="field__label">${t("plan.free_text")}</span>
          <input
            class="input"
            .value=${this.freeText}
            maxlength="100"
            placeholder=${t("plan.free_text_example")}
            @input=${(e: Event) => {
              this.freeText = (e.target as HTMLInputElement).value;
              if (this.freeText) this.recipeId = null;
            }}
          />
        </label>
        <button class="btn btn--primary" ?disabled=${!ready}>${t("plan.save")}</button>
        ${missing.length > 0 && this.entry && this.entry.date >= isoDate(new Date())
          ? html`<button type="button" class="btn" @click=${() => this.open({ type: "shopping", ingredients: missing })}>${t("plan.add_missing")} (${missing.length})</button>`
          : nothing}
        <div class="btn-row btn-row--center">
          ${planned ? html`<button type="button" class="btn btn--small" @click=${() => this.open({ type: "detail", id: planned.id, servings: this.entry?.servings })}>${t("plan.show_recipe")}</button>` : nothing}
          ${this.entry
            ? html`<button
                type="button"
                class="btn btn--small btn--danger"
                @click=${() => {
                  this.store.removePlanEntry(this.entry!.id).catch(() => {});
                  this.close();
                }}
              >
                ${t("plan.remove")}
              </button>`
            : nothing}
        </div>
      </form>
    </fp-sheet>`;
  }
}

// ─── One recipe ────────────────────────────────────────────────────────────

export class RecipeDetail extends MealSheetElement {
  @property({ attribute: false }) recipeId = "";
  @property({ attribute: false }) initialServings: number | null = null;
  @state() private servings = 4;

  connectedCallback(): void {
    super.connectedCallback();
    this.servings = this.initialServings ?? this.store.recipe(this.recipeId)?.servings ?? 4;
  }

  render() {
    const t = this.t;
    const recipe = this.store.recipe(this.recipeId);
    if (!recipe) return nothing;
    const ingredients = scaleIngredients(recipe.ingredients, recipe.servings, this.servings);
    const steps = (recipe.instructions ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
    return html`<fp-sheet .heading=${recipe.title} .closeLabel=${t("common.close")}>
      <div class="stack stack--wide">
        <div class="recipe-hero">
          <span class="recipe-hero__emoji" aria-hidden="true">${recipe.emoji}</span>
          ${recipe.prep_minutes ? html`<span class="recipe-hero__meta">${icon(mdiTimerOutline)} ${t("recipes.minutes", { n: recipe.prep_minutes })}</span>` : nothing}
          <button
            type="button"
            class="icon-btn heart ${recipe.is_favorite ? "heart--on" : ""}"
            aria-pressed=${recipe.is_favorite ? "true" : "false"}
            aria-label=${t(recipe.is_favorite ? "recipes.favorite_remove" : "recipes.favorite_add")}
            @click=${() => this.store.setFavorite(recipe.id, !recipe.is_favorite).catch(() => {})}
          >
            ${icon(recipe.is_favorite ? mdiHeart : mdiHeartOutline)}
          </button>
        </div>
        <section class="stack">
          <div class="section-head">
            <h3 class="section-title">${t("recipes.ingredients")}</h3>
            ${this.stepper(this.servings, (n) => (this.servings = n), t("plan.servings"))}
          </div>
          <p class="help-text">${t("recipes.servings_count", { n: this.servings })}</p>
          <ul class="ingredient-list">
            ${ingredients.map((i) => html`<li><span class="ingredient-list__qty">${formatQuantity(i.amount, i.unit)}</span><span>${i.name}</span></li>`)}
          </ul>
        </section>
        ${steps.length
          ? html`<section class="stack"><h3 class="section-title">${t("recipes.steps")}</h3><ol class="steps">${steps.map((s) => html`<li>${s}</li>`)}</ol></section>`
          : nothing}
        ${recipe.source_url
          ? html`<a class="link-btn" href=${recipe.source_url} target="_blank" rel="noreferrer noopener">${icon(mdiOpenInNew)} ${t("recipes.source")}</a>`
          : nothing}
        <div class="stack">
          <button type="button" class="btn btn--primary" ?disabled=${ingredients.length === 0} @click=${() => this.open({ type: "shopping", ingredients })}>
            ${icon(mdiCart)} ${t("recipes.to_shopping")}
          </button>
          <button type="button" class="btn btn--quiet" @click=${() => this.open({ type: "editor", id: recipe.id })}>${icon(mdiPencil)} ${t("recipes.edit")}</button>
        </div>
      </div>
    </fp-sheet>`;
  }
}

// ─── New or changed recipe ─────────────────────────────────────────────────

export class RecipeEditor extends MealSheetElement {
  @property({ attribute: false }) recipeId: string | null = null;
  @state() private summary = "";
  @state() private emoji = RECIPE_EMOJIS[0];
  @state() private servings = 4;
  @state() private minutes = "";
  @state() private ingredientText = "";
  @state() private instructions = "";
  @state() private sourceUrl = "";
  @state() private busy = false;
  @state() private importUrl = "";
  @state() private importState: string | null = null; // null | busy | done | error code

  connectedCallback(): void {
    super.connectedCallback();
    const r = this.store.recipe(this.recipeId);
    if (!r) return;
    this.summary = r.title;
    this.emoji = r.emoji;
    this.servings = r.servings;
    this.minutes = r.prep_minutes ? String(r.prep_minutes) : "";
    this.ingredientText = ingredientsToText(r.ingredients);
    this.instructions = r.instructions ?? "";
    this.sourceUrl = r.source_url ?? "";
  }

  /** Reads the recipe in Home Assistant and fills the form; nothing is saved yet */
  private async importRecipe(): Promise<void> {
    this.importState = "busy";
    try {
      const r = await this.store.importRecipe(this.importUrl.trim());
      this.summary = r.title;
      this.emoji = guessRecipeEmoji(r.title);
      if (r.servings) this.servings = r.servings;
      this.minutes = r.prep_minutes ? String(r.prep_minutes) : "";
      this.ingredientText = r.ingredients.join("\n");
      this.instructions = r.steps.join("\n");
      this.sourceUrl = r.source_url;
      this.importState = "done";
    } catch (e) {
      const code = (e as { code?: string }).code ?? "fetch_failed";
      this.importState = ["no_recipe", "bad_url", "not_public", "too_large"].includes(code) ? code : "fetch_failed";
    }
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.summary.trim()) return;
    this.busy = true;
    try {
      const minutes = Number(this.minutes);
      const saved = await this.store.saveRecipe({
        ...(this.recipeId ? { id: this.recipeId } : {}),
        title: this.summary.trim(),
        emoji: this.emoji,
        servings: this.servings,
        prep_minutes: minutes >= 1 && minutes <= 1440 ? Math.round(minutes) : null,
        ingredients: ingredientsFromText(this.ingredientText),
        instructions: this.instructions.trim() || null,
        source_url: /^https?:\/\//.test(this.sourceUrl.trim()) ? this.sourceUrl.trim() : null,
      });
      if (saved) this.open({ type: "detail", id: saved.id });
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  private async deleteRecipe(): Promise<void> {
    const r = this.store.recipe(this.recipeId);
    if (!r || !confirm(this.t("recipes.delete_confirm", { title: r.title }))) return;
    try {
      await this.store.deleteRecipe(r.id);
      this.close();
    } catch {
      // The store shows the error
    }
  }

  private input = (setter: (v: string) => void) => (e: Event) => setter((e.target as HTMLInputElement).value);

  render() {
    const t = this.t;
    const existing = this.store.recipe(this.recipeId);
    return html`<fp-sheet .heading=${t(existing ? "recipes.edit_title" : "recipes.new")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${existing
          ? nothing
          : html`<div class="field import-box">
              <label class="field__label" for="recipe-import">${t("recipes.import.label")}</label>
              <div class="shopping-input">
                <input id="recipe-import" class="input" type="url" inputmode="url" .value=${this.importUrl} placeholder=${t("recipes.import.placeholder")} @input=${this.input((v) => (this.importUrl = v))} />
                <button type="button" class="btn btn--small" ?disabled=${!this.importUrl.trim() || this.importState === "busy"} @click=${this.importRecipe}>
                  ${icon(mdiLink)} ${t(this.importState === "busy" ? "recipes.import.busy" : "recipes.import.submit")}
                </button>
              </div>
              ${this.importState === "done" ? html`<p class="help-text" role="status">${t("recipes.import.done")}</p>` : nothing}
              ${this.importState && !["busy", "done"].includes(this.importState)
                ? html`<p class="error-text" role="alert">${t(`recipes.import.error.${this.importState}`)}</p>`
                : nothing}
            </div>`}
        <label class="field">
          <span class="field__label">${t("recipes.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="100" required @input=${this.input((v) => (this.summary = v))} />
        </label>
        <fieldset class="field">
          <legend class="field__label">${t("recipes.field.emoji")}</legend>
          <div class="avatar-grid">
            ${RECIPE_EMOJIS.map(
              (em) => html`<label class="avatar-option">
                <input type="radio" name="emoji" .checked=${this.emoji === em} @change=${() => (this.emoji = em)} aria-label=${em} />
                <span aria-hidden="true">${em}</span>
              </label>`
            )}
          </div>
        </fieldset>
        <div class="field-row">
          <div class="field"><span class="field__label">${t("recipes.field.servings")}</span>${this.stepper(this.servings, (n) => (this.servings = n), t("recipes.field.servings"))}</div>
          <label class="field">
            <span class="field__label">${t("recipes.field.minutes")}</span>
            <input class="input input--short" type="number" inputmode="numeric" min="1" max="1440" .value=${this.minutes} @input=${this.input((v) => (this.minutes = v))} />
          </label>
        </div>
        <label class="field">
          <span class="field__label">${t("recipes.field.ingredients")}</span>
          <span class="help-text" id="ingredients-help">${t("recipes.field.ingredients_help")}</span>
          <textarea class="input textarea" rows="7" aria-describedby="ingredients-help" .value=${this.ingredientText} @input=${this.input((v) => (this.ingredientText = v))}></textarea>
        </label>
        <label class="field">
          <span class="field__label">${t("recipes.field.steps")}</span>
          <span class="help-text" id="steps-help">${t("recipes.field.steps_help")}</span>
          <textarea class="input textarea" rows="6" maxlength="10000" aria-describedby="steps-help" .value=${this.instructions} @input=${this.input((v) => (this.instructions = v))}></textarea>
        </label>
        <label class="field">
          <span class="field__label">${t("recipes.field.source")}</span>
          <input class="input" type="url" inputmode="url" maxlength="500" placeholder="https://" .value=${this.sourceUrl} @input=${this.input((v) => (this.sourceUrl = v))} />
        </label>
        ${this.store.error ? html`<p class="error-text" role="alert">${t("recipes.error")}</p>` : nothing}
        <button class="btn btn--primary" ?disabled=${!this.summary.trim() || this.busy}>${t("recipes.save")}</button>
        ${existing ? html`<button type="button" class="btn btn--danger" @click=${this.deleteRecipe}>${icon(mdiDelete)} ${t("recipes.delete")}</button>` : nothing}
      </form>
    </fp-sheet>`;
  }
}

// ─── Ingredients onto the shopping list ────────────────────────────────────

/**
 * The ingredients with ticks before they go onto the list.
 * Unticked from the start: pantry staples and what's already open on the list.
 */
export class ToShoppingSheet extends MealSheetElement {
  @property({ attribute: false }) ingredients: Ingredient[] = [];
  @state() private selected = new Set<number>();
  @state() private busy = false;

  private get openNames(): Set<string> {
    return new Set(this.store.shopping.filter((i) => !i.checked).map((i) => i.name.toLowerCase()));
  }

  connectedCallback(): void {
    super.connectedCallback();
    const open = this.openNames;
    this.selected = new Set(this.ingredients.flatMap((ing, i) => (isPantryItem(ing) || open.has(ing.name.toLowerCase()) ? [] : [i])));
  }

  private toggle(i: number): void {
    const next = new Set(this.selected);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    this.selected = next;
  }

  private async submit(): Promise<void> {
    const chosen = this.ingredients.filter((_, i) => this.selected.has(i)).map(toShoppingEntry);
    this.busy = true;
    try {
      await this.store.addEntries(chosen, "merge");
      this.say(this.t("to_shopping.done", { n: chosen.length }));
      this.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  render() {
    const t = this.t;
    const open = this.openNames;
    return html`<fp-sheet .heading=${t("to_shopping.title")} .closeLabel=${t("common.close")}>
      <div class="stack">
        ${this.ingredients.length === 0
          ? html`<p class="help-text">${t("to_shopping.nothing")}</p>`
          : html`<p class="help-text">${t("to_shopping.text")}</p>
              <ul class="item-list">
                ${this.ingredients.map((ing, i) => {
                  const entry = toShoppingEntry(ing);
                  return html`<li class="item ${this.selected.has(i) ? "" : "item--skipped"}">
                    <button type="button" class="check" aria-pressed=${this.selected.has(i) ? "true" : "false"} aria-label=${ingredientLine(ing)} @click=${() => this.toggle(i)}>${icon(mdiCheck)}</button>
                    <span class="item__body item__body--static">
                      <span class="item__name">${entry.name}</span>
                      ${entry.quantity ? html`<span class="item__qty">${entry.quantity}</span>` : nothing}
                      ${open.has(ing.name.toLowerCase()) ? html`<span class="item__note">${t("to_shopping.already")}</span>` : nothing}
                    </span>
                  </li>`;
                })}
              </ul>
              <button type="button" class="btn btn--primary" ?disabled=${this.selected.size === 0 || this.busy} @click=${this.submit}>
                ${t("to_shopping.submit", { n: this.selected.size })}
              </button>`}
        <button type="button" class="btn btn--quiet" @click=${() => this.close()}>${t("common.cancel")}</button>
      </div>
    </fp-sheet>`;
  }
}
