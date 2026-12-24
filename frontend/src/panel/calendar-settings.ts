import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import type { CalendarSetting } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { StoreElement } from "./store-element.ts";

interface Row extends CalendarSetting {
  name: string;
  shown: boolean;
}

const HOLIDAY_WORDS = ["feiertag", "holiday", "ferien"];

/** Which Home Assistant calendars the planner shows, whose they are, and which are holidays. Fires "closed". */
export class CalendarSettings extends StoreElement {
  @state() private rows: Row[] = [];
  @state() private busy = false;

  static styles = [base, calendarStyles, css`:host { display: contents; }`];

  connectedCallback(): void {
    super.connectedCallback();
    const store = this.store;
    const chosen = new Map((store.data?.family.calendars ?? []).map((c) => [c.entity_id, c]));
    const own = store.data?.own_calendar;
    const states = store.hass?.states ?? {};
    const lower = (s: string) => s.toLowerCase();
    this.rows = Object.values(states)
      .filter((s) => s.entity_id.startsWith("calendar.") && s.entity_id !== own)
      .map((s) => {
        const name = String(s.attributes.friendly_name ?? s.entity_id);
        const saved = chosen.get(s.entity_id);
        // Suggestions for calendars not chosen yet: a member's name, or holidays in the name
        // "name@example.com Paul" → Paul: the last word names the person
        const lastWord = lower(name).split(/[\s_.@-]+/).filter(Boolean).pop() ?? "";
        const member = store.members.find((m) => lower(m.name) === lastWord);
        const holiday = HOLIDAY_WORDS.some((w) => lower(name).includes(w));
        return {
          entity_id: s.entity_id,
          name,
          shown: !!saved,
          member_id: saved ? saved.member_id : holiday ? null : member?.id ?? null,
          holidays: saved ? saved.holidays : holiday,
        };
      })
      .sort((a, b) => Number(b.shown) - Number(a.shown) || a.name.localeCompare(b.name));
  }

  private update_(entityId: string, patch: Partial<Row>): void {
    this.rows = this.rows.map((r) => (r.entity_id === entityId ? { ...r, ...patch } : r));
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    this.busy = true;
    try {
      await this.store.saveCalendars(
        this.rows.filter((r) => r.shown).map((r) => ({ entity_id: r.entity_id, member_id: r.member_id, holidays: r.holidays }))
      );
      this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  render() {
    const t = this.t;
    return html`<fp-sheet .heading=${t("calendar.calendars")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${t("calendar.calendars_text")}</p>
        ${this.rows.length === 0
          ? html`<p class="notice">${t("calendar.calendars_none")}</p>`
          : html`<div>
              ${this.rows.map(
                (r) => html`<div class="calendar-row">
                  <input
                    type="checkbox"
                    id=${`show-${r.entity_id}`}
                    .checked=${r.shown}
                    @change=${(e: Event) => this.update_(r.entity_id, { shown: (e.target as HTMLInputElement).checked })}
                  />
                  <label class="calendar-row__name" for=${`show-${r.entity_id}`}>${r.name}</label>
                  ${r.shown
                    ? html`<div class="calendar-row__opts">
                        <label class="check-row">
                          <input
                            type="checkbox"
                            .checked=${r.holidays}
                            @change=${(e: Event) => this.update_(r.entity_id, { holidays: (e.target as HTMLInputElement).checked })}
                          />
                          ${t("calendar.calendar_holidays")}
                        </label>
                        ${r.holidays
                          ? nothing
                          : html`<select
                              class="input"
                              aria-label=${`${t("calendar.calendar_person")}: ${r.name}`}
                              @change=${(e: Event) => this.update_(r.entity_id, { member_id: (e.target as HTMLSelectElement).value || null })}
                            >
                              <option value="" ?selected=${!r.member_id}>${t("calendar.calendar_family")}</option>
                              ${this.store.members.map((m) => html`<option value=${m.id} ?selected=${r.member_id === m.id}>${m.name}</option>`)}
                            </select>`}
                      </div>`
                    : nothing}
                </div>`
              )}
            </div>`}
        ${this.store.error ? html`<p class="error-text" role="alert">${t("family.error", { message: this.store.error })}</p>` : nothing}
        <button class="btn btn--primary" ?disabled=${this.busy}>${t("calendar.save_calendars")}</button>
      </form>
    </fp-sheet>`;
  }
}
