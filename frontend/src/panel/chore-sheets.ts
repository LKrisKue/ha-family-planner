import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { CHORE_EMOJIS, MAX_STARS, REPEATS, REWARD_EMOJIS, TIMES_OF_DAY, WEEKDAYS, weekdayShort } from "../lib/chores.ts";
import { isoDate, isoWeekday, parseIsoDate } from "../lib/dates.ts";
import { icon, mdiDelete, mdiMinus, mdiPlus } from "../shared/icons.ts";
import type { ChoreRepeat, TimeOfDay } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { choresStyles } from "../styles/chores.ts";
import { mealsStyles } from "../styles/meals.ts";
import { StoreElement } from "./store-element.ts";

type Who = "one" | "rotation" | "anyone";

class ChoreSheetElement extends StoreElement {
  static styles = [base, calendarStyles, mealsStyles, choresStyles, css`:host { display: contents; }`];

  protected close(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }

  protected get language(): string {
    return this.store.hass?.language ?? "de";
  }

  protected stepper(value: number, onChange: (n: number) => void, o: { min: number; max: number; step?: number; label: string; less: string; more: string }) {
    const step = o.step ?? 1;
    return html`<div class="stepper" role="group" aria-label=${o.label}>
      <button type="button" class="icon-btn" ?disabled=${value <= o.min} aria-label=${o.less} @click=${() => onChange(Math.max(o.min, value - step))}>${icon(mdiMinus)}</button>
      <output class="stepper__value" aria-live="polite">${value}</output>
      <button type="button" class="icon-btn" ?disabled=${value >= o.max} aria-label=${o.more} @click=${() => onChange(Math.min(o.max, value + step))}>${icon(mdiPlus)}</button>
    </div>`;
  }

  protected emojiGrid(name: string, emojis: string[], value: string, onChange: (e: string) => void) {
    return html`<div class="avatar-grid">
      ${emojis.map(
        (em) => html`<label class="avatar-option">
          <input type="radio" name=${name} .checked=${value === em} @change=${() => onChange(em)} aria-label=${em} />
          <span aria-hidden="true">${em}</span>
        </label>`
      )}
    </div>`;
  }
}

// ─── Chore ───────────────────────────────────────────────────────────────

export class ChoreEditor extends ChoreSheetElement {
  @property({ attribute: false }) choreId: string | null = null;
  /** From a person's column on the board: that person (null = "for everyone") */
  @property({ attribute: false }) presetAssignee?: string | null;
  @state() private summary = "";
  @state() private emoji = CHORE_EMOJIS[0];
  @state() private who: Who = "one";
  @state() private assigneeId: string | null = null;
  @state() private rotation: string[] = [];
  @state() private repeatMode: ChoreRepeat = "weekly";
  @state() private startDate = isoDate(new Date());
  @state() private weekdays: number[] = [isoWeekday(new Date())];
  @state() private timeOfDay: TimeOfDay | null = null;
  @state() private stars = 1;
  @state() private busy = false;

  connectedCallback(): void {
    super.connectedCallback();
    const c = this.store.chore(this.choreId);
    if (!c) {
      if (this.presetAssignee === null) this.who = "anyone";
      this.assigneeId = this.presetAssignee ?? this.store.active?.id ?? this.store.members[0]?.id ?? null;
      return;
    }
    this.summary = c.title;
    this.emoji = c.emoji;
    this.who = c.rotation.length ? "rotation" : c.assignee_id ? "one" : "anyone";
    this.assigneeId = c.assignee_id ?? this.store.members[0]?.id ?? null;
    this.rotation = [...c.rotation];
    this.repeatMode = c.repeat;
    this.startDate = c.start_date;
    if (c.weekdays.length) this.weekdays = [...c.weekdays];
    this.timeOfDay = c.time_of_day;
    this.stars = c.stars;
  }

  private get ready(): boolean {
    return (
      !!this.summary.trim() &&
      !!this.startDate &&
      (this.who !== "rotation" || this.rotation.length >= 2) &&
      (this.who !== "one" || !!this.assigneeId) &&
      (this.repeatMode !== "weekly" || this.weekdays.length > 0)
    );
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.ready || this.busy) return;
    this.busy = true;
    try {
      await this.store.saveChore({
        ...(this.choreId ? { id: this.choreId } : {}),
        title: this.summary.trim(),
        emoji: this.emoji,
        repeat: this.repeatMode,
        weekdays: this.repeatMode === "weekly" ? this.weekdays : [],
        start_date: this.startDate,
        assignee_id: this.who === "one" ? this.assigneeId : null,
        rotation: this.who === "rotation" ? this.rotation : [],
        time_of_day: this.timeOfDay,
        stars: this.stars,
      });
      const people = this.who === "rotation" ? this.rotation : this.who === "one" && this.assigneeId ? [this.assigneeId] : [];
      this.dispatchEvent(new CustomEvent("saved", { detail: { title: this.summary.trim(), people }, bubbles: true, composed: true }));
      this.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  private async deleteChore(): Promise<void> {
    const c = this.store.chore(this.choreId);
    if (!c || !confirm(this.t("chores.delete_confirm", { title: c.title }))) return;
    try {
      await this.store.deleteChore(c.id);
      this.close();
    } catch {
      // The store shows the error
    }
  }

  private toggleRotation(id: string): void {
    this.rotation = this.rotation.includes(id) ? this.rotation.filter((x) => x !== id) : [...this.rotation, id];
  }

  private toggleWeekday(d: number): void {
    this.weekdays = this.weekdays.includes(d) ? this.weekdays.filter((x) => x !== d) : [...this.weekdays, d].sort();
  }

  render() {
    const t = this.t;
    const members = this.store.members;
    const existing = this.store.chore(this.choreId);
    return html`<fp-sheet .heading=${t(existing ? "chores.edit" : "chores.new")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="field__label">${t("chores.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="80" required placeholder=${t("chores.field.title_example")} @input=${(e: Event) => (this.summary = (e.target as HTMLInputElement).value)} />
        </label>
        <fieldset class="field">
          <legend class="field__label">${t("chores.field.emoji")}</legend>
          ${this.emojiGrid("chore-emoji", CHORE_EMOJIS, this.emoji, (em) => (this.emoji = em))}
        </fieldset>
        <fieldset class="field">
          <legend class="field__label">${t("chores.field.who")}</legend>
          <div class="segments segments--wrap">
            ${(["one", "rotation", "anyone"] as const).map(
              (m) => html`<label class="segment">
                <input type="radio" name="who" .checked=${this.who === m} @change=${() => (this.who = m)} />
                <span>${t(`chores.who.${m}`)}</span>
              </label>`
            )}
          </div>
          ${this.who === "one"
            ? html`<div class="member-picker">
                ${members.map(
                  (m) => html`<label class="member-pick">
                    <input type="radio" name="assignee" .checked=${this.assigneeId === m.id} @change=${() => (this.assigneeId = m.id)} aria-label=${m.name} />
                    <fp-avatar .member=${m} size="m" ?active=${this.assigneeId === m.id}></fp-avatar>
                    <span>${m.name}</span>
                  </label>`
                )}
              </div>`
            : nothing}
          ${this.who === "rotation"
            ? html`<p class="help-text">${t("chores.rotation_help")}</p>
                <div class="member-picker">
                  ${members.map((m) => {
                    const position = this.rotation.indexOf(m.id);
                    return html`<button type="button" class="member-pick" aria-pressed=${position >= 0 ? "true" : "false"} @click=${() => this.toggleRotation(m.id)}>
                      <fp-avatar .member=${m} size="m" ?active=${position >= 0}></fp-avatar>
                      <span>${m.name}</span>
                      ${position >= 0 ? html`<span class="member-pick__order">${position + 1}</span>` : nothing}
                    </button>`;
                  })}
                </div>`
            : nothing}
        </fieldset>
        <fieldset class="field">
          <legend class="field__label">${t("chores.field.repeat")}</legend>
          <div class="segments segments--wrap">
            ${REPEATS.map(
              (r) => html`<label class="segment">
                <input type="radio" name="repeat" .checked=${this.repeatMode === r} @change=${() => (this.repeatMode = r)} />
                <span>${t(`chores.repeat.${r}`)}</span>
              </label>`
            )}
          </div>
        </fieldset>
        ${this.repeatMode === "weekly"
          ? html`<fieldset class="field">
              <legend class="field__label">${t("chores.field.weekdays")}</legend>
              <div class="weekday-row">
                ${WEEKDAYS.map(
                  (d) => html`<button type="button" class="weekday" aria-pressed=${this.weekdays.includes(d) ? "true" : "false"} @click=${() => this.toggleWeekday(d)}>
                    ${weekdayShort(d, this.language)}
                  </button>`
                )}
              </div>
            </fieldset>`
          : nothing}
        <label class="field">
          <span class="field__label">${t(this.repeatMode === "none" ? "chores.field.date_once" : "chores.field.date_start")}</span>
          <input class="input input--short" type="date" required .value=${this.startDate} @input=${(e: Event) => (this.startDate = (e.target as HTMLInputElement).value)} />
          ${this.repeatMode === "monthly" && this.startDate
            ? html`<span class="help-text">${t("chores.repeat.desc.monthly", { day: parseIsoDate(this.startDate).getDate() })}</span>`
            : nothing}
        </label>
        <fieldset class="field">
          <legend class="field__label">${t("chores.field.time")}</legend>
          <div class="segments segments--wrap">
            ${[null, ...TIMES_OF_DAY.map((x) => x.id)].map(
              (id) => html`<label class="segment">
                <input type="radio" name="time" .checked=${this.timeOfDay === id} @change=${() => (this.timeOfDay = id)} />
                <span>${id ? `${TIMES_OF_DAY.find((x) => x.id === id)?.emoji} ` : ""}${t(`chores.time.${id ?? "any"}`)}</span>
              </label>`
            )}
          </div>
        </fieldset>
        <div class="field">
          <span class="field__label">${t("chores.field.stars")}</span>
          <div class="stars-field">
            ${this.stepper(this.stars, (n) => (this.stars = n), {
              min: 1,
              max: MAX_STARS,
              label: t("chores.field.stars"),
              less: t("chores.fewer_stars"),
              more: t("chores.more_stars"),
            })}
            <span class="stars-field__preview" aria-hidden="true">${"⭐".repeat(this.stars)}</span>
          </div>
        </div>
        <button class="btn btn--primary" ?disabled=${!this.ready || this.busy}>${t("chores.save")}</button>
        ${existing ? html`<button type="button" class="btn btn--danger" @click=${this.deleteChore}>${icon(mdiDelete)} ${t("chores.delete")}</button>` : nothing}
      </form>
    </fp-sheet>`;
  }
}

// ─── Reward ──────────────────────────────────────────────────────────────

const COST_STEP = 5;

export class RewardEditor extends ChoreSheetElement {
  @property({ attribute: false }) rewardId: string | null = null;
  @property({ attribute: false }) presetMember: string | null = null;
  @state() private summary = "";
  @state() private emoji = REWARD_EMOJIS[0];
  @state() private memberId: string | null = null;
  @state() private cost = 20;
  @state() private busy = false;

  connectedCallback(): void {
    super.connectedCallback();
    const r = this.store.rewards.find((x) => x.id === this.rewardId);
    if (!r) {
      const members = this.store.members;
      this.memberId = this.presetMember ?? members.find((m) => m.role === "child")?.id ?? members[0]?.id ?? null;
      return;
    }
    this.summary = r.title;
    this.emoji = r.emoji;
    this.memberId = r.member_id;
    this.cost = r.cost;
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.summary.trim() || !this.memberId) return;
    this.busy = true;
    try {
      await this.store.saveReward({
        ...(this.rewardId ? { id: this.rewardId } : {}),
        title: this.summary.trim(),
        emoji: this.emoji,
        member_id: this.memberId,
        cost: this.cost,
      });
      this.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  private async deleteReward(): Promise<void> {
    const r = this.store.rewards.find((x) => x.id === this.rewardId);
    if (!r || !confirm(this.t("rewards.delete_confirm", { title: r.title }))) return;
    try {
      await this.store.deleteReward(r.id);
      this.close();
    } catch {
      // The store shows the error
    }
  }

  render() {
    const t = this.t;
    const existing = this.store.rewards.find((x) => x.id === this.rewardId);
    return html`<fp-sheet .heading=${t(existing ? "rewards.edit" : "rewards.new")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="field__label">${t("rewards.field.title")}</span>
          <input class="input" .value=${this.summary} maxlength="80" required placeholder=${t("rewards.field.title_example")} @input=${(e: Event) => (this.summary = (e.target as HTMLInputElement).value)} />
        </label>
        <fieldset class="field">
          <legend class="field__label">${t("rewards.field.emoji")}</legend>
          ${this.emojiGrid("reward-emoji", REWARD_EMOJIS, this.emoji, (em) => (this.emoji = em))}
        </fieldset>
        <fieldset class="field">
          <legend class="field__label">${t("rewards.field.member")}</legend>
          <div class="member-picker">
            ${this.store.members.map(
              (m) => html`<label class="member-pick">
                <input type="radio" name="reward-member" .checked=${this.memberId === m.id} @change=${() => (this.memberId = m.id)} aria-label=${m.name} />
                <fp-avatar .member=${m} size="m" ?active=${this.memberId === m.id}></fp-avatar>
                <span>${m.name}</span>
              </label>`
            )}
          </div>
        </fieldset>
        <div class="field">
          <span class="field__label">${t("rewards.field.cost")}</span>
          <div class="stars-field">
            ${this.stepper(this.cost, (n) => (this.cost = n), {
              min: COST_STEP,
              max: 500,
              step: COST_STEP,
              label: t("rewards.field.cost"),
              less: t("rewards.fewer"),
              more: t("rewards.more"),
            })}
            <span class="stars-field__preview" aria-hidden="true">⭐</span>
          </div>
        </div>
        <button class="btn btn--primary" ?disabled=${!this.summary.trim() || !this.memberId || this.busy}>${t("rewards.save")}</button>
        ${existing ? html`<button type="button" class="btn btn--danger" @click=${this.deleteReward}>${icon(mdiDelete)} ${t("rewards.delete")}</button>` : nothing}
      </form>
    </fp-sheet>`;
  }
}
