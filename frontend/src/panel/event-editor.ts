import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { addDays, fromInputs, isoDate, localIso, parseIsoDate, toTimeInput } from "../lib/dates.ts";
import { CATEGORY_EMOJI, EVENT_CATEGORIES, REMIND_MINUTES } from "../lib/categories.ts";
import { REPEATS, type Occurrence, type Repeat } from "../lib/events.ts";
import { icon, mdiDelete } from "../shared/icons.ts";
import type { Scope } from "../shared/store.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { StoreElement } from "./store-element.ts";

const nextFullHour = (): Date => {
  const d = new Date();
  d.setHours(d.getHours() + 1, 0, 0, 0);
  return d;
};

/**
 * New or own event. For a repeating event the editor asks whether the change is for this
 * occurrence, this and all following ones, or the whole series.
 * Fires "closed" when done.
 */
export class EventEditor extends StoreElement {
  @property({ attribute: false }) occurrence?: Occurrence;
  /** Preset day for a new event (YYYY-MM-DD) */
  @property({ attribute: false }) date?: string;
  /** Preset person for a new event (the calendar's filter) */
  @property({ attribute: false }) memberId: string | null = null;

  @state() private summary = "";
  @state() private allDay = false;
  @state() private day = "";
  @state() private lastDay = "";
  @state() private from = "";
  @state() private to = "";
  @state() private repeat: Repeat = "none";
  @state() private until = "";
  @state() private who: string[] = [];
  @state() private location = "";
  @state() private notes = "";
  @state() private category: string | null = null;
  @state() private responsible: string | null = null;
  @state() private remind: number | null = null;
  /** Also enter picking up as an event of its own */
  @state() private pickup = false;
  @state() private scope: Scope = "one";
  @state() private busy = false;

  static styles = [
    base,
    calendarStyles,
    css`
      :host { display: contents; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    const o = this.occurrence;
    const series = o ? this.store.event(o.uid) : undefined;
    let start: Date;
    let end: Date;
    if (o) {
      start = o.start;
      end = o.end;
    } else {
      start = nextFullHour();
      if (this.date) {
        const d = parseIsoDate(this.date);
        d.setHours(start.getHours(), 0, 0, 0);
        start = d;
      }
      end = new Date(start.getTime() + 3600000);
    }
    this.summary = o?.title ?? "";
    this.allDay = o?.allDay ?? false;
    this.day = isoDate(start);
    // All-day events end at midnight after their last day
    this.lastDay = isoDate(o?.allDay ? addDays(end, -1) : start);
    this.from = toTimeInput(start);
    this.to = toTimeInput(end);
    this.repeat = series?.repeat ?? "none";
    this.until = series?.until ?? "";
    this.who = series?.member_ids ?? (this.memberId ? [this.memberId] : []);
    this.location = series?.location ?? "";
    this.notes = series?.notes ?? "";
    this.category = series?.category ?? null;
    this.responsible = series?.responsible_id ?? null;
    this.remind = series?.remind ?? null;
    this.scope = o?.recurrenceId ? "one" : "all";
  }

  private get series() {
    return this.store.event(this.occurrence?.uid ?? null);
  }

  /** Timed: an end time before the start time means "after midnight" */
  private range(): { start: string; end: string; startDate: Date; endDate: Date } {
    if (this.allDay) {
      const last = this.lastDay && this.lastDay >= this.day ? this.lastDay : this.day;
      const endDay = isoDate(addDays(parseIsoDate(last), 1));
      return { start: this.day, end: endDay, startDate: parseIsoDate(this.day), endDate: parseIsoDate(endDay) };
    }
    const s = fromInputs(this.day, this.from);
    let e = fromInputs(this.day, this.to);
    if (e < s) e = addDays(e, 1);
    return { start: localIso(s), end: localIso(e), startDate: s, endDate: e };
  }

  private close(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.summary.trim() || !this.day) return;
    const { start, end } = this.range();
    const o = this.occurrence;
    // One occurrence becomes a single event; a series keeps its rhythm
    const repeat = o?.recurrenceId && this.scope === "one" ? "none" : this.repeat;
    const fields = {
      title: this.summary.trim(),
      start,
      end,
      repeat,
      until: repeat !== "none" && this.until ? this.until : null,
      member_ids: this.who,
      location: this.location.trim() || null,
      notes: this.notes.trim() || null,
      category: this.category,
      responsible_id: this.responsible,
      remind: this.remind,
    };
    this.busy = true;
    try {
      if (o?.uid && o.recurrenceId && this.scope !== "all") {
        await this.store.saveEvent(fields, { id: o.uid, occurrence: o.recurrenceId, scope: this.scope });
      } else if (o?.uid && o.recurrenceId && this.scope === "all") {
        // Whole series: keep its first start date, take the new times
        const series = this.series;
        const { startDate, endDate } = this.range();
        const length = endDate.getTime() - startDate.getTime();
        let seriesStart = start;
        let seriesEnd = end;
        if (series) {
          const firstDay = series.start.slice(0, 10);
          if (this.allDay) {
            seriesStart = firstDay;
            seriesEnd = isoDate(new Date(parseIsoDate(firstDay).getTime() + length));
          } else {
            const s = fromInputs(firstDay, this.from);
            seriesStart = localIso(s);
            seriesEnd = localIso(new Date(s.getTime() + length));
          }
        }
        await this.store.saveEvent({ ...fields, start: seriesStart, end: seriesEnd }, { id: o.uid });
      } else {
        await this.store.saveEvent(fields, o?.uid ? { id: o.uid } : undefined);
      }
      if (this.pickup && this.responsible && !this.allDay) {
        // Picking up is a trip of its own – at the end, for the person who drives
        const pickupStart = this.range().endDate;
        await this.store.saveEvent({
          title: this.t("calendar.pickup_title", { title: fields.title }),
          start: localIso(pickupStart),
          end: localIso(new Date(pickupStart.getTime() + 15 * 60000)),
          repeat: fields.repeat,
          until: fields.until,
          member_ids: [this.responsible],
          location: fields.location,
          notes: null,
          category: fields.category,
          responsible_id: this.responsible,
          remind: fields.remind,
        });
      }
      this.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  private async deleteEvent(): Promise<void> {
    const o = this.occurrence;
    if (!o?.uid) return;
    const scope: Scope = o.recurrenceId ? this.scope : "all";
    const label = this.t(`calendar.scope.${scope}`);
    const question = o.recurrenceId
      ? this.t("calendar.delete_confirm_scope", { title: o.title, scope: label })
      : this.t("calendar.delete_confirm", { title: o.title });
    if (!confirm(question)) return;
    try {
      await this.store.deleteEvent(o.uid, o.recurrenceId, scope);
      this.close();
    } catch {
      // The store shows the error
    }
  }

  private input = (setter: (v: string) => void) => (e: Event) => setter((e.target as HTMLInputElement).value);

  render() {
    const t = this.t;
    const o = this.occurrence;
    const recurring = !!o?.recurrenceId;
    const { startDate, endDate } = this.range();
    const valid = this.summary.trim() && this.day && endDate >= startDate;
    // Rhythm and end of the series only make sense for the whole series or a new one
    const showRepeat = !recurring || this.scope !== "one";
    const toggleWho = (id: string) => (this.who = this.who.includes(id) ? this.who.filter((x) => x !== id) : [...this.who, id]);

    return html`<fp-sheet .heading=${t(o ? "calendar.edit" : "calendar.new")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        ${recurring
          ? html`<fieldset class="field">
              <legend class="field__label">${t("calendar.scope")}</legend>
              <div class="segments segments--wrap">
                ${(["one", "future", "all"] as const).map(
                  (s) => html`<label class="segment">
                    <input type="radio" name="scope" .checked=${this.scope === s} @change=${() => (this.scope = s)} />
                    <span>${t(`calendar.scope.${s}`)}</span>
                  </label>`
                )}
              </div>
            </fieldset>`
          : nothing}

        <label class="field">
          <span class="field__label">${t("calendar.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="120" required placeholder=${t("calendar.field.title_example")} @input=${this.input((v) => (this.summary = v))} />
        </label>

        <div class="segments" role="radiogroup" aria-label=${t("calendar.field.all_day")}>
          ${[false, true].map(
            (v) => html`<label class="segment">
              <input type="radio" name="all-day" .checked=${this.allDay === v} @change=${() => (this.allDay = v)} />
              <span>${v ? t("calendar.field.all_day") : `${t("calendar.field.from_time")} – ${t("calendar.field.to_time")}`}</span>
            </label>`
          )}
        </div>

        ${this.allDay
          ? html`<div class="field-row field-row--even">
              <label class="field">
                <span class="field__label">${t("calendar.field.start_date")}</span>
                <input
                  class="input"
                  type="date"
                  required
                  .value=${this.day}
                  @input=${this.input((v) => {
                    this.day = v;
                    if (this.lastDay < v) this.lastDay = v;
                  })}
                />
              </label>
              <label class="field">
                <span class="field__label">${t("calendar.field.end_date")}</span>
                <input class="input" type="date" required min=${this.day} .value=${this.lastDay} @input=${this.input((v) => (this.lastDay = v))} />
              </label>
            </div>`
          : html`<label class="field">
                <span class="field__label">${t("calendar.field.date")}</span>
                <input class="input" type="date" required .value=${this.day} @input=${this.input((v) => (this.day = v))} />
              </label>
              <div class="field-row field-row--even">
                <label class="field">
                  <span class="field__label">${t("calendar.field.from_time")}</span>
                  <input class="input" type="time" required step="300" .value=${this.from} @input=${this.input((v) => (this.from = v))} />
                </label>
                <label class="field">
                  <span class="field__label">${t("calendar.field.to_time")}</span>
                  <input class="input" type="time" required step="300" .value=${this.to} @input=${this.input((v) => (this.to = v))} />
                </label>
              </div>`}

        ${showRepeat
          ? html`<fieldset class="field">
                <legend class="field__label">${t("calendar.field.repeat")}</legend>
                <div class="segments segments--wrap">
                  ${REPEATS.map(
                    (r) => html`<label class="segment">
                      <input type="radio" name="repeat" .checked=${this.repeat === r} @change=${() => (this.repeat = r)} />
                      <span>${t(`calendar.repeat.${r}`)}</span>
                    </label>`
                  )}
                </div>
              </fieldset>
              ${this.repeat !== "none"
                ? html`<label class="field">
                    <span class="field__label">${t("calendar.field.until")}</span>
                    <input class="input input--short" type="date" min=${this.day} .value=${this.until} @input=${this.input((v) => (this.until = v))} />
                  </label>`
                : nothing}`
          : nothing}

        <fieldset class="field">
          <legend class="field__label">${t("calendar.field.who")}</legend>
          <p class="help-text">${t("calendar.field.who_help")}</p>
          <div class="member-picker">
            ${this.store.members.map(
              (m) => html`<button type="button" class="member-pick" aria-pressed=${this.who.includes(m.id) ? "true" : "false"} @click=${() => toggleWho(m.id)}>
                <fp-avatar .member=${m} size="m" ?active=${this.who.includes(m.id)}></fp-avatar>
                <span>${m.name}</span>
              </button>`
            )}
          </div>
        </fieldset>

        <fieldset class="field">
          <legend class="field__label">${t("calendar.field.category")}</legend>
          <div class="segments segments--wrap">
            ${EVENT_CATEGORIES.map(
              (c) => html`<label class="segment">
                <input
                  type="checkbox"
                  .checked=${this.category === c}
                  @change=${(e: Event) => (this.category = (e.target as HTMLInputElement).checked ? c : null)}
                />
                <span>${CATEGORY_EMOJI[c]} ${t(`calendar.category.${c}`)}</span>
              </label>`
            )}
          </div>
        </fieldset>

        <fieldset class="field">
          <legend class="field__label">🚗 ${t("calendar.field.responsible")}</legend>
          <p class="help-text">${t("calendar.field.responsible_help")}</p>
          <div class="member-picker">
            ${this.store.members.map(
              (m) => html`<button
                type="button"
                class="member-pick"
                aria-pressed=${this.responsible === m.id ? "true" : "false"}
                @click=${() => (this.responsible = this.responsible === m.id ? null : m.id)}
              >
                <fp-avatar .member=${m} size="m" ?active=${this.responsible === m.id}></fp-avatar>
                <span>${m.name}</span>
              </button>`
            )}
          </div>
          ${this.responsible && !this.allDay && !o
            ? html`<label class="check-row">
                <input type="checkbox" .checked=${this.pickup} @change=${(e: Event) => (this.pickup = (e.target as HTMLInputElement).checked)} />
                <span>${t("calendar.field.pickup", { time: this.to })}</span>
              </label>`
            : nothing}
        </fieldset>

        <label class="field">
          <span class="field__label">⏰ ${t("calendar.field.remind")}</span>
          <select
            class="input input--short"
            @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value;
              this.remind = v ? Number(v) : null;
            }}
          >
            <option value="" ?selected=${this.remind === null}>${t("calendar.remind.none")}</option>
            ${REMIND_MINUTES.map((m) => html`<option value=${m} ?selected=${this.remind === m}>${t(`calendar.remind.${m}`)}</option>`)}
          </select>
          <span class="help-text">${t("calendar.field.remind_help")}</span>
        </label>

        <label class="field">
          <span class="field__label">${t("calendar.field.location")}</span>
          <input class="input" .value=${this.location} maxlength="200" @input=${this.input((v) => (this.location = v))} />
        </label>
        <label class="field">
          <span class="field__label">${t("calendar.field.notes")}</span>
          <textarea class="input textarea" rows="3" maxlength="2000" .value=${this.notes} @input=${this.input((v) => (this.notes = v))}></textarea>
        </label>

        ${this.summary.trim() && endDate < startDate ? html`<p class="error-text" role="alert">${t("calendar.error_end")}</p>` : nothing}
        ${this.store.error ? html`<p class="error-text" role="alert">${t("family.error", { message: this.store.error })}</p>` : nothing}
        <button class="btn btn--primary" ?disabled=${!valid || this.busy}>${t("calendar.save")}</button>
        ${o ? html`<button type="button" class="btn btn--danger" @click=${this.deleteEvent}>${icon(mdiDelete)} ${t("calendar.delete")}</button>` : nothing}
      </form>
    </fp-sheet>`;
  }
}
