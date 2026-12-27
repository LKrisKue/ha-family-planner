import { css, html } from "lit";
import { state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { WEEKDAYS, weekdayShort } from "../lib/chores.ts";
import { NO_LUNCH_AWAY } from "../lib/kita.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { choresStyles } from "../styles/chores.ts";
import { StoreElement } from "./store-element.ts";

/** Which weekdays lunch is eaten in the Kita, and how closure days are found in the calendar. */
export class LunchAwaySheet extends StoreElement {
  @state() private weekdays: number[] = [];
  @state() private words = "";
  @state() private busy = false;

  static styles = [base, calendarStyles, choresStyles, css`:host { display: contents; }`];

  connectedCallback(): void {
    super.connectedCallback();
    const settings = this.store.data?.family.lunch_away ?? NO_LUNCH_AWAY;
    // Not set up yet: Monday to Friday is what almost every Kita does
    this.weekdays = settings.weekdays.length ? [...settings.weekdays] : [1, 2, 3, 4, 5];
    this.words = settings.closed_words.join(", ");
  }

  private async save(weekdays: number[]): Promise<void> {
    this.busy = true;
    try {
      const words = this.words.split(",").map((w) => w.trim()).filter(Boolean).slice(0, 10);
      await this.store.setLunchAway(weekdays, words.length ? words : NO_LUNCH_AWAY.closed_words);
      this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  private toggle(d: number): void {
    this.weekdays = this.weekdays.includes(d) ? this.weekdays.filter((x) => x !== d) : [...this.weekdays, d].sort();
  }

  render() {
    const t = this.t;
    const language = this.store.hass?.language ?? "de";
    const active = !!this.store.data?.family.lunch_away?.weekdays.length;
    return html`<fp-sheet .heading=${t("lunch.title")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${(e: Event) => (e.preventDefault(), this.save(this.weekdays))}>
        <p class="help-text">${t("lunch.help")}</p>
        <fieldset class="field">
          <legend class="field__label">${t("lunch.weekdays")}</legend>
          <div class="weekday-row">
            ${WEEKDAYS.map(
              (d) => html`<button type="button" class="weekday" aria-pressed=${this.weekdays.includes(d) ? "true" : "false"} @click=${() => this.toggle(d)}>
                ${weekdayShort(d, language)}
              </button>`
            )}
          </div>
        </fieldset>
        <label class="field">
          <span class="field__label">${t("lunch.words")}</span>
          <input class="input" .value=${this.words} maxlength="300" @input=${(e: Event) => (this.words = (e.target as HTMLInputElement).value)} />
          <span class="help-text">${t("lunch.words_help")}</span>
        </label>
        <button class="btn btn--primary" ?disabled=${this.busy || this.weekdays.length === 0}>${t("lunch.save")}</button>
        ${active ? html`<button type="button" class="btn btn--quiet" ?disabled=${this.busy} @click=${() => this.save([])}>${t("lunch.off")}</button>` : ""}
      </form>
    </fp-sheet>`;
  }
}
