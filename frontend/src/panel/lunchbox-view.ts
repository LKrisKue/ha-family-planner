import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { addDays, isoDate, startOfDay, startOfWeek } from "../lib/dates.ts";
import { closedReason, NO_LUNCH_AWAY } from "../lib/kita.ts";
import {
  boxesOn,
  cycleStartFor,
  cycleWeek,
  itemParts,
  mergeRows,
  packingDay,
  parseLunchboxWorkbook,
  planFor,
  shoppingCandidates,
  splitLines,
  type ParsedWorkbook,
} from "../lib/lunchbox.ts";
import { readXlsx } from "../lib/xlsx.ts";
import { icon, mdiCart, mdiChevronLeft, mdiChevronRight, mdiFileExcel } from "../shared/icons.ts";
import type { LunchboxItem, Member } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { choresStyles } from "../styles/chores.ts";
import { homeStyles } from "../styles/home.ts";
import { mealsStyles } from "../styles/meals.ts";
import { StoreElement } from "./store-element.ts";

const styles = [base, calendarStyles, mealsStyles, homeStyles, choresStyles];

/** "Mandarine ★" → Mandarine with a "neu" chip */
export const boxItems = (items: string[], newLabel: string) =>
  html`<ul class="box-items">
    ${items.map((raw) => {
      const { text, isNew } = itemParts(raw);
      return html`<li>${text}${isNew ? html`<span class="new-chip">${newLabel}</span>` : nothing}</li>`;
    })}
  </ul>`;

/** Notes come from the info sheets as lines like "Topic – text"; short lines without a dash are headings */
const notesText = (text: string) =>
  html`<div class="rules__text">
    ${text.split("\n").map((line) => {
      if (!line.trim()) return nothing;
      if (!line.includes(" – ") && line.length <= 60) return html`<h4 class="rules__heading">${line}</h4>`;
      const [topic, ...rest] = line.split(" – ");
      return html`<p>${rest.length ? html`<strong class="rules__topic">${topic}</strong> – ${rest.join(" – ")}` : line}</p>`;
    })}
  </div>`;

type BoxSheet = { type: "import" } | { type: "cell"; item: LunchboxItem; title: string };

/** Kita-Boxen: what goes into which box on a day, from an imported Excel plan. */
export class LunchboxView extends StoreElement {
  @property({ type: Boolean }) wide = false;
  @state() private day = packingDay();
  @state() private sheet?: BoxSheet;

  static styles = [...styles, css`:host { display: flex; flex-direction: column; gap: var(--sp-4); }`];

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  private dayLabel(d: Date): string {
    const today = startOfDay(new Date());
    if (isoDate(d) === isoDate(today)) return this.t("boxes.today");
    if (isoDate(d) === isoDate(addDays(today, 1))) return this.t("boxes.tomorrow");
    return new Intl.DateTimeFormat(this.language, { weekday: "long" }).format(d);
  }

  /** Kita closed that day: a public holiday or a closure event like "Kita geschlossen" */
  private closed(d: Date): string | null {
    const from = startOfWeek(d);
    return closedReason(d, this.store.knownEvents(from, addDays(from, 7)), this.store.data?.family.lunch_away ?? NO_LUNCH_AWAY);
  }

  private shopNextWeek(): void {
    const store = this.store;
    const monday = addDays(startOfWeek(this.day), 7);
    const lists = Array.from({ length: 5 }, (_, i) => addDays(monday, i))
      // No boxes on days the Kita is closed
      .filter((d) => !this.closed(d))
      .flatMap((d) =>
      boxesOn(planFor(store.lunchboxPlans, d), store.lunchboxItems, d).flatMap((b) => b.rows.map((r) => r.items))
    );
    const names = shoppingCandidates(lists);
    if (!names.length) {
      this.dispatchEvent(new CustomEvent("message", { detail: this.t("boxes.shop_nothing"), bubbles: true, composed: true }));
      return;
    }
    const ingredients = names.map((name) => ({ name, amount: null, unit: null }));
    this.dispatchEvent(new CustomEvent("open-sheet", { detail: { type: "shopping", ingredients }, bubbles: true, composed: true }));
  }

  private dayBoxes(d: Date) {
    const t = this.t;
    const store = this.store;
    const plan = planFor(store.lunchboxPlans, d);
    const boxes = boxesOn(plan, store.lunchboxItems, d);
    if (!boxes.length) return html`<p class="help-text">${t("boxes.nothing")}</p>`;
    const nameOf = (id: string | null) => store.member(id)?.name ?? t("boxes.all_kids");
    return boxes.map(
      ({ box, rows }) => html`<section class="box-card">
        <h3 class="box-card__title">${box}</h3>
        ${mergeRows(rows).map(
          (g) => html`<div class="box-group">
            <span class="box-group__who">
              ${g.rows
                .map((r) => store.member(r.member_id))
                .filter((m): m is Member => !!m)
                .map((m) => html`<fp-avatar .member=${m} size="xs"></fp-avatar>`)}
              <span>${g.rows.map((r) => nameOf(r.member_id)).join(" & ")}</span>
            </span>
            ${boxItems(g.items, t("boxes.new"))}
            ${store.canManage
              ? html`<div class="box-group__edit">
                  ${g.rows.map(
                    (r) => html`<button
                      type="button"
                      @click=${() => (this.sheet = { type: "cell", item: r, title: t("boxes.edit_title", { box, name: nameOf(r.member_id), day: this.dayLabel(d) }) })}
                    >
                      ${t("boxes.edit_for", { name: nameOf(r.member_id) })}
                    </button>`
                  )}
                </div>`
              : nothing}
          </div>`
        )}
      </section>`
    );
  }

  render() {
    const t = this.t;
    const store = this.store;
    const plans = store.lunchboxPlans;
    if (!plans.length) {
      return html`<div class="placeholder placeholder--compact">
          <span class="placeholder__icon tile--meals" aria-hidden="true">🍱</span>
          <h2>${t("boxes.empty_title")}</h2>
          <p>${t("boxes.empty_text")}</p>
          ${store.canManage
            ? html`<button type="button" class="btn btn--primary" @click=${() => (this.sheet = { type: "import" })}>${icon(mdiFileExcel)} ${t("boxes.import")}</button>`
            : nothing}
        </div>
        ${this.sheetElement()}`;
    }
    const day = this.day;
    const weekStart = startOfWeek(day);
    const plan = planFor(plans, day);
    const week = plan ? cycleWeek(plan, day) : null;
    const closed = this.closed(day);
    const notes = store.data?.family.lunchbox_notes ?? "";
    const thisWeek = plan ? cycleWeek(plan, new Date()) : 1;
    return html`<div class="boxes-head">
        ${plan ? html`<p class="count-chip">${t("boxes.plan_week", { plan: plan.name, week: week!, weeks: plan.cycle_weeks })}</p>` : nothing}
        ${plan && plan.cycle_weeks > 1 && store.canManage
          ? html`<label class="boxes-week">
              <span>${t("boxes.this_week_is")}</span>
              <select @change=${(e: Event) => store.setLunchboxCycle(cycleStartFor(new Date(), Number((e.target as HTMLSelectElement).value))).catch(() => {})}>
                ${Array.from({ length: plan.cycle_weeks }, (_, i) => i + 1).map(
                  (n) => html`<option value=${n} ?selected=${thisWeek === n}>${t("boxes.week_n", { n })}</option>`
                )}
              </select>
            </label>`
          : nothing}
      </div>
      <div class="day-picker">
        <button type="button" class="icon-btn" aria-label=${t("calendar.prev")} @click=${() => (this.day = addDays(weekStart, -7))}>${icon(mdiChevronLeft)}</button>
        <div class="day-picker__days" role="radiogroup" aria-label=${t("boxes.title")}>
          ${Array.from({ length: 5 }, (_, i) => addDays(weekStart, i)).map((d) => {
            const active = isoDate(d) === isoDate(day);
            return html`<button type="button" role="radio" aria-checked=${active ? "true" : "false"} class="day-chip ${active ? "day-chip--active" : ""}" @click=${() => (this.day = d)}>
              <span>${new Intl.DateTimeFormat(this.language, { weekday: "short" }).format(d)}</span>
              <strong>${d.getDate()}</strong>
            </button>`;
          })}
        </div>
        <button type="button" class="icon-btn" aria-label=${t("calendar.next")} @click=${() => (this.day = addDays(weekStart, 7))}>${icon(mdiChevronRight)}</button>
      </div>
      <h2 class="group__title">${t("boxes.for_day", { day: this.dayLabel(day) })}</h2>
      ${closed ? html`<p class="notice notice--holiday">${t("boxes.closed", { name: closed })}</p>` : nothing}
      ${closed
        ? nothing
        : !plan
        ? html`<p class="help-text">${t("boxes.no_plan_season")}</p>`
        : html`<div class=${this.wide ? "box-columns" : "stack"}>${this.dayBoxes(day)}</div>`}
      <div class="btn-row">
        <button type="button" class="btn" @click=${this.shopNextWeek}>${icon(mdiCart)} ${t("boxes.shop_next_week")}</button>
        ${store.canManage
          ? html`<button type="button" class="btn btn--quiet" @click=${() => (this.sheet = { type: "import" })}>${icon(mdiFileExcel)} ${t("boxes.reimport")}</button>`
          : nothing}
      </div>
      ${plan?.notes || notes
        ? html`<details class="rules">
            <summary>${t("boxes.rules")}</summary>
            ${plan?.notes ? notesText(plan.notes) : nothing} ${notes ? notesText(notes) : nothing}
          </details>`
        : nothing}
      ${this.sheetElement()}`;
  }

  private sheetElement() {
    const sheet = this.sheet;
    if (!sheet) return nothing;
    const closed = () => (this.sheet = undefined);
    if (sheet.type === "import")
      return keyed("import", html`<fp-lunchbox-import .store=${this.store} .t=${this.t} @closed=${closed}></fp-lunchbox-import>`);
    return keyed(
      sheet.item.id,
      html`<fp-lunchbox-cell .store=${this.store} .t=${this.t} .item=${sheet.item} .heading=${sheet.title} @closed=${closed}></fp-lunchbox-cell>`
    );
  }
}

// ─── Sheets ──────────────────────────────────────────────────────────────

class BoxSheetElement extends StoreElement {
  static styles = [...styles, css`:host { display: contents; }`];

  protected close(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }
}

/** Changes what goes into one box for one child; an empty field removes it */
export class LunchboxCellSheet extends BoxSheetElement {
  @property({ attribute: false }) item!: LunchboxItem;
  @property({ attribute: false }) heading = "";
  @state() private text = "";

  connectedCallback(): void {
    super.connectedCallback();
    this.text = this.item.items.join("\n");
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    try {
      await this.store.saveLunchboxCell({ id: this.item.id }, splitLines(this.text).slice(0, 20));
      this.close();
    } catch {
      // The store shows the error
    }
  }

  render() {
    const t = this.t;
    return html`<fp-sheet .heading=${this.heading} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="help-text">${t("boxes.edit_help")}</span>
          <textarea class="input cell-editor" rows="6" .value=${this.text} @input=${(e: Event) => (this.text = (e.target as HTMLTextAreaElement).value)}></textarea>
        </label>
        <button class="btn btn--primary">${t("boxes.save")}</button>
      </form>
    </fp-sheet>`;
  }
}

const monthName = (m: number, language: string): string => new Intl.DateTimeFormat(language, { month: "long" }).format(new Date(2024, m - 1, 1));

/**
 * Reads an Excel plan in the browser, lets the family say which child is who, then imports it.
 * The file itself never leaves the device; only the recognised plan is sent to Home Assistant.
 */
export class LunchboxImportSheet extends BoxSheetElement {
  @state() private parsed?: ParsedWorkbook;
  @state() private status: null | "reading" | "error_file" | "error_layout" | "busy" = null;
  @state() private kidMap: Record<string, string> = {};
  @state() private thisWeek = 1;
  @state() private withNotes = true;

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  private async readFile(e: Event): Promise<void> {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.status = "reading";
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error("too_large");
      const result = parseLunchboxWorkbook(await readXlsx(await file.arrayBuffer()));
      if (!result.plans.length) {
        this.status = "error_layout";
        this.parsed = undefined;
        return;
      }
      // Match children by name; otherwise the family chooses
      const members = this.store.members;
      this.kidMap = Object.fromEntries(result.kids.map((k) => [k, members.find((m) => m.name.toLowerCase() === k.toLowerCase())?.id ?? ""]));
      this.parsed = result;
      this.status = null;
    } catch {
      this.status = "error_file";
      this.parsed = undefined;
    }
  }

  private async submit(): Promise<void> {
    const parsed = this.parsed;
    if (!parsed) return;
    this.status = "busy";
    const now = new Date();
    try {
      await this.store.importLunchboxes(
        parsed.plans.map((p) => ({
          name: p.name,
          from_month: p.fromMonth,
          to_month: p.toMonth,
          cycle_weeks: p.cycleWeeks,
          cycle_start: cycleStartFor(now, ((this.thisWeek - 1) % p.cycleWeeks) + 1),
          notes: p.notes || null,
          items: p.entries.map((e) => ({
            week: e.week,
            weekday: e.weekday,
            box: e.box.slice(0, 60),
            box_order: Math.min(e.boxOrder, 50),
            member_id: (e.kid && this.kidMap[e.kid]) || null,
            items: e.items.slice(0, 20).map((i) => i.slice(0, 120)),
          })),
        })),
        this.withNotes ? parsed.notes.slice(0, 20000) : ""
      );
      this.close();
    } catch {
      this.status = null;
    }
  }

  render() {
    const t = this.t;
    const store = this.store;
    const parsed = this.parsed;
    const maxWeeks = parsed ? Math.max(...parsed.plans.map((p) => p.cycleWeeks)) : 1;
    return html`<fp-sheet .heading=${t("boxes.import.title")} .closeLabel=${t("common.close")}>
      <div class="stack">
        <label class="file-pick">
          ${icon(mdiFileExcel)}
          <span>${t(this.status === "reading" ? "boxes.import.reading" : "boxes.import.file")}</span>
          <input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" @change=${this.readFile} />
        </label>
        ${this.status === "error_file" || this.status === "error_layout"
          ? html`<p class="error-text" role="alert">${t(`boxes.import.${this.status}`)}</p>`
          : nothing}
        ${parsed
          ? html`<section class="import-summary">
                <h3>${t("boxes.import.found")}</h3>
                <ul class="plain-list">
                  ${parsed.plans.map(
                    (p) => html`<li>
                      <strong>${p.name}</strong>
                      ${t("boxes.import.plan_line", {
                        season:
                          p.fromMonth && p.toMonth
                            ? t("boxes.import.season", { from: monthName(p.fromMonth, this.language), to: monthName(p.toMonth, this.language) })
                            : t("boxes.import.all_year"),
                        weeks: p.cycleWeeks,
                      })}
                    </li>`
                  )}
                </ul>
              </section>
              ${parsed.kids.length
                ? html`<fieldset class="field">
                    <legend class="field__label">${t("boxes.import.kids")}</legend>
                    ${store.members.length ? nothing : html`<p class="help-text">${t("boxes.import.no_profile")}</p>`}
                    ${parsed.kids.map(
                      (kid) => html`<label class="map-row">
                        <span class="map-row__kid">${kid}</span>
                        <select @change=${(e: Event) => (this.kidMap = { ...this.kidMap, [kid]: (e.target as HTMLSelectElement).value })}>
                          <option value="" ?selected=${!this.kidMap[kid]}>${t("boxes.import.skip")}</option>
                          ${store.members.map((m) => html`<option value=${m.id} ?selected=${this.kidMap[kid] === m.id}>${m.name}</option>`)}
                        </select>
                      </label>`
                    )}
                  </fieldset>`
                : nothing}
              ${maxWeeks > 1
                ? html`<fieldset class="field">
                    <legend class="field__label">${t("boxes.this_week_is")}</legend>
                    <div class="segments">
                      ${Array.from({ length: maxWeeks }, (_, i) => i + 1).map(
                        (n) => html`<label class="segment">
                          <input type="radio" name="this-week" .checked=${this.thisWeek === n} @change=${() => (this.thisWeek = n)} />
                          <span>${t("boxes.week_n", { n })}</span>
                        </label>`
                      )}
                    </div>
                  </fieldset>`
                : nothing}
              ${parsed.notes
                ? html`<label class="check-row">
                    <input type="checkbox" .checked=${this.withNotes} @change=${(e: Event) => (this.withNotes = (e.target as HTMLInputElement).checked)} />
                    <span>${t("boxes.import.with_notes")}</span>
                  </label>`
                : nothing}
              ${store.lunchboxPlans.length ? html`<p class="help-text"><strong>${t("boxes.import.replace")}</strong></p>` : nothing}
              <button type="button" class="btn btn--primary" ?disabled=${this.status === "busy"} @click=${this.submit}>${t("boxes.import.submit")}</button>`
          : nothing}
      </div>
    </fp-sheet>`;
  }
}

