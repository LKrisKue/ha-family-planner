import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { birthdayValue, dateInputValue, displayName, upcoming, type NextBirthday } from "../lib/birthdays.ts";
import { icon, mdiDelete, mdiPencil, mdiPlus } from "../shared/icons.ts";
import type { Birthday } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { StoreElement } from "./store-element.ts";

interface Draft {
  id?: string;
  name: string;
  nickname: string;
  date: string;
  yearKnown: boolean;
  memberId: string | null;
}

/** "heute", "morgen", "in 12 Tagen" */
export function inDays(n: NextBirthday, t: (k: string, v?: Record<string, string | number>) => string): string {
  return n.days === 0 ? t("birthdays.today") : n.days === 1 ? t("birthdays.tomorrow") : t("birthdays.in_days", { n: n.days });
}

/** "Oma Erika wird 71" / "Patenkind hat Geburtstag" */
export function birthdayLine(n: NextBirthday, t: (k: string, v?: Record<string, string | number>) => string): string {
  const name = displayName(n.birthday);
  return n.age !== null ? t("birthdays.turns", { name, age: n.age }) : t("birthdays.has_birthday", { name });
}

/** Familie → Geburtstage: everyone's next birthday; adults add and change them. */
export class BirthdayList extends StoreElement {
  @state() private draft?: Draft;
  @state() private busy = false;

  static styles = [
    base,
    calendarStyles,
    css`
      :host { display: block; }
      .birthday-list { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; border-radius: var(--r-card); background: var(--surface); box-shadow: var(--shadow-sm); }
      .birthday { display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-3) var(--sp-4); }
      .birthday + .birthday { border-top: 1px solid var(--border); }
      .birthday__cake { font-size: 1.5rem; line-height: 1; flex: none; }
      .birthday__text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .birthday__text span { color: var(--ink-soft); font-size: var(--fs-small); }
      .birthday--soon .birthday__when { color: var(--accent); font-weight: 600; }
    `,
  ];

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  private open(b?: Birthday): void {
    this.draft = b
      ? { id: b.id, name: b.name, nickname: b.nickname ?? "", date: dateInputValue(b), yearKnown: b.year !== null, memberId: b.member_id }
      : { name: "", nickname: "", date: "", yearKnown: true, memberId: null };
  }

  private close(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    const d = this.draft;
    if (!d || !d.name.trim() || !d.date || this.busy) return;
    this.busy = true;
    try {
      await this.store.saveBirthday({
        id: d.id,
        name: d.name.trim(),
        nickname: d.nickname.trim(),
        date: birthdayValue(d.date, d.yearKnown),
        member_id: d.memberId,
      });
      this.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  private async deleteEntry(): Promise<void> {
    const d = this.draft;
    if (!d?.id || !confirm(this.t("birthdays.delete_confirm", { name: d.nickname.trim() || d.name }))) return;
    try {
      await this.store.deleteBirthday(d.id);
      this.close();
    } catch {
      // The store shows the error
    }
  }

  private sheet() {
    const d = this.draft;
    if (!d) return nothing;
    const t = this.t;
    const set = (fields: Partial<Draft>) => (this.draft = { ...d, ...fields });
    return html`<fp-sheet .heading=${t(d.id ? "birthdays.edit" : "birthdays.add")} .closeLabel=${t("common.close")} @closed=${() => (this.draft = undefined)}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="field__label">${t("birthdays.name")}</span>
          <input class="input" .value=${d.name} maxlength="80" required @input=${(e: Event) => set({ name: (e.target as HTMLInputElement).value })} />
        </label>
        <label class="field">
          <span class="field__label">${t("birthdays.nickname")}</span>
          <input class="input" .value=${d.nickname} maxlength="80" placeholder=${t("birthdays.nickname_example")} @input=${(e: Event) => set({ nickname: (e.target as HTMLInputElement).value })} />
          <span class="help-text">${t("birthdays.nickname_help")}</span>
        </label>
        <label class="field">
          <span class="field__label">${t("birthdays.date")}</span>
          <input class="input input--short" type="date" required .value=${d.date} @input=${(e: Event) => set({ date: (e.target as HTMLInputElement).value })} />
        </label>
        <label class="check-row">
          <input type="checkbox" .checked=${!d.yearKnown} @change=${(e: Event) => set({ yearKnown: !(e.target as HTMLInputElement).checked })} />
          <span>${t("birthdays.year_unknown")}</span>
        </label>
        <label class="field">
          <span class="field__label">${t("birthdays.member")}</span>
          <select class="input" @change=${(e: Event) => set({ memberId: (e.target as HTMLSelectElement).value || null })}>
            <option value="" ?selected=${!d.memberId}>${t("birthdays.member_none")}</option>
            ${this.store.members.map((m) => html`<option value=${m.id} ?selected=${d.memberId === m.id}>${m.name}</option>`)}
          </select>
          <span class="help-text">${t("birthdays.member_help")}</span>
        </label>
        <button class="btn btn--primary" ?disabled=${this.busy || !d.name.trim() || !d.date}>${t("birthdays.save")}</button>
        ${d.id ? html`<button type="button" class="btn btn--danger" @click=${this.deleteEntry}>${icon(mdiDelete)} ${t("birthdays.delete")}</button>` : nothing}
      </form>
    </fp-sheet>`;
  }

  render() {
    const t = this.t;
    const store = this.store;
    const list = upcoming(store.birthdays);
    const format = new Intl.DateTimeFormat(this.language, { day: "numeric", month: "long" });
    return html`<section class="stack">
        <h2 class="section-title">${t("birthdays.title")}</h2>
        ${list.length
          ? html`<ul class="birthday-list">
              ${list.map(
                (n) => html`<li class="birthday ${n.days <= 7 ? "birthday--soon" : ""}">
                  ${n.birthday.member_id && store.member(n.birthday.member_id)
                    ? html`<fp-avatar .member=${store.member(n.birthday.member_id)!} size="xs"></fp-avatar>`
                    : html`<span class="birthday__cake" aria-hidden="true">🎂</span>`}
                  <span class="birthday__text">
                    <strong>${displayName(n.birthday)}</strong>
                    ${n.birthday.nickname ? html`<span>${n.birthday.name}</span>` : nothing}
                    <span class="birthday__when">${format.format(n.date)}${n.age !== null ? ` · ${t("birthdays.age", { age: n.age })}` : ""} · ${inDays(n, t)}</span>
                  </span>
                  ${store.canManage
                    ? html`<button type="button" class="icon-btn" aria-label=${`${t("birthdays.edit")}: ${displayName(n.birthday)}`} @click=${() => this.open(n.birthday)}>${icon(mdiPencil)}</button>`
                    : nothing}
                </li>`
              )}
            </ul>`
          : html`<p class="help-text">${t("birthdays.empty")}</p>`}
        ${store.canManage ? html`<button type="button" class="btn" @click=${() => this.open()}>${icon(mdiPlus)} ${t("birthdays.add")}</button>` : nothing}
      </section>
      ${this.sheet()}`;
  }
}
