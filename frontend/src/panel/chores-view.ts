import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";
import { describeRepeat, occurrencesOn, starsByMember, timeEmoji, TIMES_OF_DAY, type ChoreOccurrence } from "../lib/chores.ts";
import { colorHex } from "../lib/constants.ts";
import { addDays, isoDate, parseIsoDate, startOfWeek } from "../lib/dates.ts";
import { dueLabel, groupByDue } from "../lib/reminders.ts";
import { icon, mdiAccountGroup, mdiCheck, mdiChevronLeft, mdiChevronRight, mdiPlus } from "../shared/icons.ts";
import type { Member, Reward } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { choresStyles } from "../styles/chores.ts";
import { StoreElement } from "./store-element.ts";

type View = "today" | "week" | "all" | "rewards" | "reminders";
const VIEWS: View[] = ["today", "week", "all", "reminders", "rewards"];
const VIEW_KEY = "family_planner.chores_view";
const ALL = "all";
const ANY_TIME = "any";

export type ChoreSheet =
  | { type: "chore"; id: string | null; assigneeId?: string | null }
  | { type: "reward"; id: string | null; memberId?: string | null }
  | { type: "reminder"; entityId: string | null; uid: string | null; memberId: string | null };

const readView = (): View => {
  try {
    const v = localStorage.getItem(VIEW_KEY) as View | null;
    return v && VIEWS.includes(v) ? v : "today";
  } catch {
    return "today";
  }
};

/** Aufgaben: today, the coming week, all chores and the rewards to save stars for. */
export class ChoresView extends StoreElement {
  @property({ type: Boolean }) wide = false;
  @state() private view: View = readView();
  /** Whose chores are shown: the active profile by default, so children see their own list */
  @state() private filter: string | null = null;
  @state() private boardDate = isoDate(new Date());
  @state() private sheet?: ChoreSheet;
  /** "+2 ⭐" floating up from what was just ticked off */
  @state() private burst?: { key: string; stars: number };
  /** A card being dragged to another person's column (board, adults only) */
  @state() private drag?: { o: ChoreOccurrence; x: number; y: number; target: string | null | undefined };
  /** Dropped on someone else: "just this day" or "from now on"? */
  @state() private moving?: { o: ChoreOccurrence; to: string | null };
  private press?: { o: ChoreOccurrence; x: number; y: number; id: number; timer?: number; el: HTMLElement };
  private suppressClick = false;
  private burstTimer?: number;

  static styles = [base, calendarStyles, choresStyles, css`:host { display: block; }`];

  private get language(): string {
    return this.store.hass?.language ?? "de";
  }

  /** Children see their own chores first, adults the whole family */
  private get currentFilter(): string {
    const active = this.store.active;
    return this.filter ?? (active && active.role === "child" ? active.id : ALL);
  }

  @state() private message?: string;
  private messageTimer?: number;

  /** After saving: say so, and make sure the chore can be seen in the list */
  private saved(e: CustomEvent<{ title: string; people: string[] }>): void {
    const { title, people } = e.detail;
    const filter = this.currentFilter;
    if (filter !== ALL && people.length && !people.includes(filter)) this.filter = ALL;
    this.message = this.t("chores.saved", { title });
    clearTimeout(this.messageTimer);
    this.messageTimer = window.setTimeout(() => (this.message = undefined), 4000);
  }

  private setView(view: View): void {
    this.view = view;
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch {
      // Only remembered until reload
    }
  }

  private toggle(o: ChoreOccurrence): void {
    if (this.suppressClick) {
      this.suppressClick = false;
      return;
    }
    const done = !o.completion;
    if (done) {
      this.burst = { key: o.key, stars: o.chore.stars };
      clearTimeout(this.burstTimer);
      this.burstTimer = window.setTimeout(() => (this.burst = undefined), 1000);
    }
    this.store.setDone(o.chore, o.date, done, o.assigneeId).catch(() => {});
  }

  private burstFor(key: string) {
    return this.burst?.key === key ? html`<span class="star-burst" aria-hidden="true">+${this.burst.stars} ⭐</span>` : nothing;
  }

  private memberIds(): Set<string> {
    return new Set(this.store.members.map((m) => m.id));
  }

  private onDay(date: string, includeOverdue = false): ChoreOccurrence[] {
    const filter = this.currentFilter;
    return occurrencesOn(date, this.store.chores, this.store.completions, this.memberIds(), includeOverdue).filter(
      (o) => filter === ALL || o.assigneeId === filter || o.assigneeId === null || o.completion?.completed_by === filter
    );
  }

  private weekStars(): Map<string, number> {
    const monday = startOfWeek(new Date());
    return starsByMember(this.store.completions, isoDate(monday), isoDate(addDays(monday, 6)));
  }

  private dayName(date: string): string {
    const t = this.t;
    if (date === isoDate(new Date())) return t("chores.today");
    if (date === isoDate(addDays(new Date(), 1))) return t("chores.tomorrow");
    return new Intl.DateTimeFormat(this.language, { weekday: "long", day: "numeric", month: "numeric" }).format(parseIsoDate(date));
  }

  // ─── Rows ────────────────────────────────────────────────────────────────

  private row(o: ChoreOccurrence) {
    const t = this.t;
    const store = this.store;
    const { chore, completion, overdue } = o;
    const who = store.member(completion?.completed_by ?? o.assigneeId);
    const done = !!completion;
    let note: string | null = null;
    if (done && who) note = t("chores.done_by", { name: who.name });
    else if (overdue)
      note = t("chores.overdue", {
        date: new Intl.DateTimeFormat(this.language, { weekday: "short", day: "numeric", month: "numeric" }).format(parseIsoDate(o.date)),
      });
    else if (chore.time_of_day) note = `${timeEmoji(chore.time_of_day)} ${t(`chores.time.${chore.time_of_day}`)}`;
    return html`<li class="chore ${done ? "chore--done" : ""} ${overdue ? "chore--overdue" : ""}">
      <button type="button" class="check" aria-pressed=${done ? "true" : "false"} aria-label=${t(done ? "chores.uncheck" : "chores.check", { title: chore.title })} @click=${() => this.toggle(o)}>
        ${icon(mdiCheck)}${this.burstFor(o.key)}
      </button>
      <span class="chore__emoji" aria-hidden="true">${chore.emoji}</span>
      <span class="chore__body">
        <span class="chore__title">${chore.title}</span>
        ${note ? html`<span class="chore__note">${note}</span>` : nothing}
      </span>
      <span class="chore__stars" aria-label="${chore.stars} ⭐">${"⭐".repeat(chore.stars)}</span>
      <span class="chore__who" title=${who?.name ?? t("chores.anyone")}>
        ${who ? html`<fp-avatar .member=${who} size="xs"></fp-avatar>` : html`<span aria-label=${t("chores.anyone")} role="img">${icon(mdiAccountGroup)}</span>`}
      </span>
    </li>`;
  }

  private list(items: ChoreOccurrence[]) {
    return html`<ul class="chore-list">${repeat(items, (o) => o.key, (o) => this.row(o))}</ul>`;
  }

  // ─── Views ───────────────────────────────────────────────────────────────

  private familyRow(stars: Map<string, number>) {
    const t = this.t;
    const store = this.store;
    const filter = this.currentFilter;
    const rewards = this.view === "rewards";
    return html`<div class="family-row" role="group" aria-label=${t("chores.filter_label")}>
      ${store.members.map((m) => {
        const saved = Math.max(0, store.balance(m.id));
        const label = t("chores.stars", { n: rewards ? saved : stars.get(m.id) ?? 0 });
        return html`<button
          type="button"
          class="family-row__btn"
          aria-pressed=${filter === m.id ? "true" : "false"}
          aria-label=${rewards ? `${m.name}: ${t("rewards.balance", { n: saved })}` : t("chores.stars_label", { name: m.name, n: stars.get(m.id) ?? 0 })}
          @click=${() => (this.filter = m.id)}
        >
          <fp-avatar .member=${m} size="l" ?active=${filter === m.id}></fp-avatar>
          <span>${m.name}</span>
          <span class="star-count" aria-hidden="true">${label}</span>
        </button>`;
      })}
      <button type="button" class="family-row__btn" aria-pressed=${filter === ALL ? "true" : "false"} @click=${() => (this.filter = ALL)}>
        <span class="everyone-icon ${filter === ALL ? "everyone-icon--active" : ""}" aria-hidden="true">${icon(mdiAccountGroup)}</span>
        <span>${t("chores.filter_all")}</span>
      </button>
    </div>`;
  }

  private todayView() {
    const t = this.t;
    const list = this.onDay(isoDate(new Date()), true);
    if (list.some((o) => !o.completion)) return this.list(list);
    return html`<div class="placeholder placeholder--compact">
        <span class="placeholder__icon tile--chores" aria-hidden="true">🎉</span>
        <h2>${t("chores.empty_today_title")}</h2>
        <p>${t("chores.empty_today_text")}</p>
      </div>
      ${list.length ? this.list(list) : nothing}`;
  }

  private weekView() {
    const t = this.t;
    const today = isoDate(new Date());
    return Array.from({ length: 7 }, (_, i) => isoDate(addDays(new Date(), i))).map((date) => {
      const list = this.onDay(date, date === today);
      return html`<section class="group week-day">
        <h2 class="group__title">${this.dayName(date)}</h2>
        ${list.length ? this.list(list) : html`<p class="help-text">${t("chores.empty_day")}</p>`}
      </section>`;
    });
  }

  private allView() {
    const t = this.t;
    const store = this.store;
    const filter = this.currentFilter;
    const today = isoDate(new Date());
    const chores = store.chores
      // Done one-offs from the past are history, not part of the list any more
      .filter((c) => c.repeat !== "none" || c.start_date >= today || !store.completions.some((x) => x.chore_id === c.id))
      .filter((c) => filter === ALL || c.assignee_id === filter || c.rotation.includes(filter) || (!c.assignee_id && c.rotation.length === 0))
      .sort((a, b) => a.title.localeCompare(b.title));
    const manage = store.canManage;
    return html`<ul class="chore-list">
      ${repeat(
        chores,
        (c) => c.id,
        (c) => {
          const people = (c.rotation.length ? c.rotation : c.assignee_id ? [c.assignee_id] : []).map((id) => store.member(id)).filter((m): m is Member => !!m);
          return html`<li class="chore">
            <button type="button" class="chore__edit" ?disabled=${!manage} @click=${() => (this.sheet = { type: "chore", id: c.id })}>
              <span class="chore__emoji" aria-hidden="true">${c.emoji}</span>
              <span class="chore__body">
                <span class="chore__title">${c.title}</span>
                <span class="chore__note">${describeRepeat(c, t, this.language)}</span>
              </span>
              <span class="chore__people">
                ${people.length ? people.map((m) => html`<fp-avatar .member=${m} size="xs"></fp-avatar>`) : html`<span role="img" aria-label=${t("chores.anyone")}>${icon(mdiAccountGroup)}</span>`}
              </span>
              ${manage ? html`<span class="chore__who">${icon(mdiChevronRight)}</span>` : nothing}
            </button>
          </li>`;
        }
      )}
    </ul>`;
  }

  /** One column per person plus "for everyone", grouped by part of the day – made for the wall tablet. */
  private board(stars: Map<string, number>) {
    const t = this.t;
    const store = this.store;
    const today = isoDate(new Date());
    const date = this.boardDate;
    const occurrences = occurrencesOn(date, store.chores, store.completions, this.memberIds(), date === today);
    const columns = [
      ...store.members.map((m) => ({ member: m as Member | null, items: occurrences.filter((o) => o.assigneeId === m.id) })),
      { member: null, items: occurrences.filter((o) => o.assigneeId === null) },
    ];
    const label = new Intl.DateTimeFormat(this.language, { weekday: "long", day: "numeric", month: "long" }).format(parseIsoDate(date));
    const shift = (n: number) => (this.boardDate = isoDate(addDays(parseIsoDate(date), n)));
    return html`<div class="board">
      <div class="board__nav">
        <button type="button" class="icon-btn" aria-label=${t("chores.board.prev_day")} @click=${() => shift(-1)}>${icon(mdiChevronLeft)}</button>
        <strong class="board__date">${date === today ? `${t("chores.today")}, ${label}` : label}</strong>
        <button type="button" class="icon-btn" aria-label=${t("chores.board.next_day")} @click=${() => shift(1)}>${icon(mdiChevronRight)}</button>
        ${date !== today ? html`<button type="button" class="link-btn" @click=${() => (this.boardDate = today)}>${t("chores.board.back_today")}</button>` : nothing}
        ${store.canManage ? html`<span class="help-text board__hint">${t("chores.board.drag_hint")}</span>` : nothing}
      </div>
      <div class="board__columns">
        ${columns.map(({ member, items }) => {
          const name = member?.name ?? t("chores.board.anyone");
          const open = items.filter((o) => !o.completion).length;
          const groups = [...TIMES_OF_DAY.map((x) => x.id as string), ANY_TIME]
            .map((time) => ({ time, list: items.filter((o) => (o.chore.time_of_day ?? ANY_TIME) === time) }))
            .filter((g) => g.list.length > 0);
          const dropKey = member?.id ?? "";
          const dropping = this.drag && this.drag.target === dropKey && this.drag.o.assigneeId !== (member?.id ?? null);
          return html`<section
            data-drop=${dropKey}
            class="board-col ${member ? "" : "board-col--anyone"} ${open === 0 && items.length ? "board-col--done" : ""} ${dropping ? "board-col--drop" : ""}"
            style=${member ? `--member: ${colorHex(member.color)}` : ""}
            aria-label=${name}
          >
            <header class="board-col__head">
              ${member
                ? html`<fp-avatar .member=${member} size="m" ?active=${store.active?.id === member.id}></fp-avatar>`
                : html`<span class="board-col__anyone" aria-hidden="true">${icon(mdiAccountGroup)}</span>`}
              <span class="board-col__who">
                <strong>${name}</strong>
                ${member ? html`<span>${t("chores.stars", { n: stars.get(member.id) ?? 0 })}</span>` : nothing}
              </span>
              ${store.canManage
                ? html`<button type="button" class="icon-btn icon-btn--small" aria-label=${t("chores.board.new_for", { name })} @click=${() => (this.sheet = { type: "chore", id: null, assigneeId: member?.id ?? null })}>
                    ${icon(mdiPlus)}
                  </button>`
                : nothing}
            </header>
            ${groups.length === 0 ? html`<p class="board-col__empty">${t("chores.board.empty")}</p>` : nothing}
            ${groups.map(
              ({ time, list }) => html`<div class="board-col__group">
                <h3 class="board-col__time">
                  ${time !== ANY_TIME ? html`<span aria-hidden="true">${TIMES_OF_DAY.find((x) => x.id === time)?.emoji}</span>` : nothing}
                  ${t(`chores.time.${time}`)}
                </h3>
                <ul class="board-col__list">
                  ${repeat(list, (o) => o.key, (o) => this.card(o, member))}
                </ul>
              </div>`
            )}
          </section>`;
        })}
      </div>
    </div>`;
  }

  private card(o: ChoreOccurrence, member: Member | null) {
    const t = this.t;
    const done = !!o.completion;
    const doneBy = !member && o.completion ? this.store.member(o.completion.completed_by) : undefined;
    return html`<li>
      <button
        type="button"
        class="board-card ${done ? "board-card--done" : ""} ${o.overdue ? "board-card--overdue" : ""} ${this.drag?.o.key === o.key ? "board-card--dragging" : ""}"
        aria-pressed=${done ? "true" : "false"}
        aria-label=${t(done ? "chores.uncheck" : "chores.check", { title: o.chore.title })}
        @click=${() => this.toggle(o)}
        @pointerdown=${(e: PointerEvent) => this.pressStart(e, o)}
        @pointermove=${(e: PointerEvent) => this.pressMove(e)}
        @pointerup=${(e: PointerEvent) => this.pressEnd(e)}
        @pointercancel=${() => this.pressCancel()}
        @contextmenu=${(e: Event) => this.store.canManage && e.preventDefault()}
      >
        <span class="board-card__emoji" aria-hidden="true">${o.chore.emoji}</span>
        <span class="board-card__body">
          <span class="board-card__title">${o.chore.title}</span>
          <span class="board-card__meta" aria-hidden="true">${"⭐".repeat(o.chore.stars)}${doneBy ? html`<fp-avatar .member=${doneBy} size="xs"></fp-avatar>` : nothing}</span>
        </span>
        <span class="board-card__check" aria-hidden="true">${icon(mdiCheck)}</span>
        ${this.burstFor(o.key)}
      </button>
    </li>`;
  }

  // ─── Drag and drop on the board ──────────────────────────────────────────
  // Pointer events instead of HTML drag and drop, so it works on touch screens (the wall tablet):
  // mouse: drag right away; touch: hold for a moment, then drag (a quick swipe still scrolls).

  private pressStart(e: PointerEvent, o: ChoreOccurrence): void {
    if (!this.store.canManage || e.button !== 0) return;
    const el = e.currentTarget as HTMLElement;
    this.press = { o, x: e.clientX, y: e.clientY, id: e.pointerId, el };
    if (e.pointerType !== "mouse") {
      this.press.timer = window.setTimeout(() => this.startDrag(this.press!.x, this.press!.y), 350);
    }
  }

  private startDrag(x: number, y: number): void {
    const press = this.press;
    if (!press || this.drag) return;
    try {
      press.el.setPointerCapture(press.id);
    } catch {
      // The pointer is already gone
    }
    navigator.vibrate?.(15);
    this.drag = { o: press.o, x, y, target: this.columnAt(x, y) };
  }

  /** Registered for the whole view up front: only then may it stop the page from scrolling while dragging */
  private blockScroll = (e: TouchEvent): void => {
    if (this.drag && e.cancelable) e.preventDefault();
  };

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("touchmove", this.blockScroll, { passive: false });
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("touchmove", this.blockScroll);
    this.pressCancel();
  }

  private columnAt(x: number, y: number): string | null | undefined {
    const el = (this.renderRoot as ShadowRoot).elementFromPoint(x, y)?.closest<HTMLElement>("[data-drop]");
    return el ? el.dataset.drop ?? null : undefined;
  }

  private pressMove(e: PointerEvent): void {
    const press = this.press;
    if (!press || e.pointerId !== press.id) return;
    const moved = Math.hypot(e.clientX - press.x, e.clientY - press.y);
    if (!this.drag) {
      if (e.pointerType === "mouse" && moved > 6) this.startDrag(e.clientX, e.clientY);
      // A touch that moves before the hold is a scroll
      else if (e.pointerType !== "mouse" && moved > 10) this.pressCancel();
      return;
    }
    this.drag = { ...this.drag, x: e.clientX, y: e.clientY, target: this.columnAt(e.clientX, e.clientY) };
  }

  private pressEnd(e: PointerEvent): void {
    const drag = this.drag;
    this.pressCancel();
    if (!drag) return;
    // The click that follows the drop must not tick the chore off
    this.suppressClick = true;
    window.setTimeout(() => (this.suppressClick = false), 400);
    const target = this.columnAt(e.clientX, e.clientY);
    if (target === undefined) return;
    const to = target || null;
    if (to === drag.o.assigneeId) return;
    // Taking turns or a one-off: only that day can move
    if (drag.o.chore.rotation.length || drag.o.chore.repeat === "none") this.move(drag.o, to, false);
    else this.moving = { o: drag.o, to };
  }

  private pressCancel(): void {
    clearTimeout(this.press?.timer);
    this.press = undefined;
    this.drag = undefined;
  }

  private async move(o: ChoreOccurrence, to: string | null, always: boolean): Promise<void> {
    this.moving = undefined;
    const name = to ? this.store.member(to)?.name ?? "" : this.t("chores.anyone");
    try {
      await this.store.moveChore(o.chore, o.date, to, always);
      this.message = this.t(always ? "chores.moved_always" : "chores.moved_once", { title: o.chore.title, name });
      clearTimeout(this.messageTimer);
      this.messageTimer = window.setTimeout(() => (this.message = undefined), 4000);
    } catch {
      // The store shows the error
    }
  }

  private dragGhost() {
    const drag = this.drag;
    if (!drag) return nothing;
    return html`<div class="drag-ghost" style="left: ${drag.x}px; top: ${drag.y}px" aria-hidden="true">
      <span>${drag.o.chore.emoji}</span> ${drag.o.chore.title}
    </div>`;
  }

  private moveSheet() {
    const m = this.moving;
    if (!m) return nothing;
    const t = this.t;
    const name = m.to ? this.store.member(m.to)?.name ?? "" : t("chores.anyone");
    const today = isoDate(new Date());
    const onceLabel =
      m.o.date === today
        ? t("chores.move_once_today")
        : m.o.date === isoDate(addDays(new Date(), 1))
          ? t("chores.move_once_tomorrow")
          : t("chores.move_once", {
              day: new Intl.DateTimeFormat(this.language, { weekday: "long", day: "numeric", month: "numeric" }).format(parseIsoDate(m.o.date)),
            });
    return html`<fp-sheet .heading=${t("chores.move_title", { title: m.o.chore.title, name })} .closeLabel=${t("common.close")} @closed=${() => (this.moving = undefined)}>
      <div class="stack">
        <button type="button" class="btn btn--primary" @click=${() => this.move(m.o, m.to, false)}>${onceLabel}</button>
        <button type="button" class="btn" @click=${() => this.move(m.o, m.to, true)}>${t("chores.move_always")}</button>
      </div>
    </fp-sheet>`;
  }

  private rewardsView() {
    const t = this.t;
    const store = this.store;
    const filter = this.currentFilter;
    const forFilter = (r: Reward) => filter === ALL || r.member_id === filter;
    const open = store.rewards.filter((r) => !r.redeemed_at && forFilter(r) && store.member(r.member_id)).sort((a, b) => a.cost - b.cost);
    const redeemed = store.rewards
      .filter((r) => r.redeemed_at && forFilter(r))
      .sort((a, b) => b.redeemed_at!.localeCompare(a.redeemed_at!))
      .slice(0, 10);
    const dateFormat = new Intl.DateTimeFormat(this.language, { day: "numeric", month: "long" });
    const redeem = async (r: Reward, m: Member) => {
      if (!confirm(t("rewards.redeem_confirm", { title: r.title, name: m.name, cost: r.cost }))) return;
      await store.redeemReward(r.id).catch(() => {});
    };
    return html`${open.length === 0
        ? html`<div class="placeholder placeholder--compact">
            <span class="placeholder__icon tile--chores" aria-hidden="true">🎁</span>
            <h2>${t("rewards.empty_title")}</h2>
            <p>${store.canManage ? t("rewards.empty_text") : t("rewards.empty_child")}</p>
            ${store.canManage
              ? html`<button type="button" class="btn btn--primary" @click=${() => this.openReward()}>${icon(mdiPlus)} ${t("rewards.new")}</button>`
              : nothing}
          </div>`
        : html`<ul class="reward-list">
            ${repeat(
              open,
              (r) => r.id,
              (r) => {
                const m = store.member(r.member_id)!;
                const have = Math.max(0, store.balance(r.member_id));
                const ready = have >= r.cost;
                const percent = Math.min(100, Math.round((have / r.cost) * 100));
                return html`<li class="reward ${ready ? "reward--ready" : ""}" style="--member: ${colorHex(m.color)}">
                  <button type="button" class="reward__main" ?disabled=${!store.canManage} @click=${() => (this.sheet = { type: "reward", id: r.id })}>
                    <span class="reward__emoji" aria-hidden="true">${r.emoji}</span>
                    <span class="reward__body">
                      <span class="reward__title">${r.title}</span>
                      <span class="reward__who"><fp-avatar .member=${m} size="xs"></fp-avatar> ${m.name}</span>
                    </span>
                  </button>
                  <div class="reward__progress">
                    <div
                      class="progress"
                      role="progressbar"
                      aria-valuemin="0"
                      aria-valuemax=${r.cost}
                      aria-valuenow=${Math.min(have, r.cost)}
                      aria-label=${t("rewards.progress", { have: Math.min(have, r.cost), cost: r.cost })}
                    >
                      <span class="progress__fill" style="width: ${percent}%"></span>
                    </div>
                    <span class="reward__count">
                      <strong>${ready ? t("rewards.ready") : t("rewards.progress", { have, cost: r.cost })}</strong>
                      ${ready ? nothing : html`<span>${t("rewards.still_needed", { n: r.cost - have })}</span>`}
                    </span>
                  </div>
                  ${ready && store.canManage
                    ? html`<button type="button" class="btn btn--primary btn--small" @click=${() => redeem(r, m)}>${t("rewards.redeem")}</button>`
                    : nothing}
                </li>`;
              }
            )}
          </ul>`}
      ${redeemed.length
        ? html`<section class="group group--trolley">
            <h2 class="group__title">${t("rewards.history")}</h2>
            <ul class="chore-list">
              ${redeemed.map((r) => {
                const m = store.member(r.member_id);
                return html`<li class="chore">
                  <span class="chore__emoji" aria-hidden="true">${r.emoji}</span>
                  <span class="chore__body">
                    <span class="chore__title">${r.title}</span>
                    <span class="chore__note">${t("rewards.redeemed_on", { date: dateFormat.format(new Date(r.redeemed_at!)) })}</span>
                  </span>
                  <span class="chore__stars">${r.cost} ⭐</span>
                  ${m ? html`<fp-avatar .member=${m} size="xs"></fp-avatar>` : nothing}
                </li>`;
              })}
            </ul>
          </section>`
        : nothing}`;
  }

  /** Reminders of the chosen person (their lists and the family's), by when they are due */
  private remindersView() {
    const { store, t } = this;
    const filter = this.currentFilter;
    const memberId = filter === ALL ? null : filter;
    if (!store.reminderLists.length) {
      return html`<div class="placeholder placeholder--compact">
        <span class="placeholder__icon tile--chores" aria-hidden="true">🔔</span>
        <h2>${t("reminders.title")}</h2>
        <p>${t("reminders.setup_text")}</p>
        ${store.canManage ? html`<button type="button" class="btn btn--primary" @click=${() => this.openPage("einstellungen")}>${t("reminders.setup")}</button>` : nothing}
      </div>`;
    }
    const now = new Date();
    const language = store.hass?.language ?? "de";
    const lists = new Map(store.reminderListsFor(null).map((l) => [l.entityId, l]));
    const entries = store.remindersFor(memberId);
    if (!entries.length) {
      return html`<div class="placeholder placeholder--compact">
        <span class="placeholder__icon tile--chores" aria-hidden="true">🎉</span>
        <h2>${t("reminders.none")}</h2>
        <button type="button" class="btn btn--primary" @click=${() => this.openReminder(null, null)}>${icon(mdiPlus)} ${t("reminders.new")}</button>
      </div>`;
    }
    return html`${groupByDue(entries, now).map(
      (g) => html`<section class="reminder-group">
        <h2 class="reminder-group__title ${g.group === "overdue" ? "reminder-group__title--overdue" : ""}">${t(`reminders.group.${g.group}`)}</h2>
        <ul class="reminder-list">
          ${repeat(
            g.entries,
            (e) => e.entityId + e.item.uid,
            ({ entityId, item, memberId: owner }) => {
              const due = dueLabel(item.due, now, t, language);
              const person = owner ? store.member(owner) : undefined;
              return html`<li class="reminder">
                <button
                  type="button"
                  class="reminder__box"
                  aria-label=${t("reminders.complete", { title: item.summary })}
                  @click=${() => store.completeReminder(entityId, item.uid).catch(() => {})}
                >
                  ${icon(mdiCheck)}
                </button>
                <button type="button" class="reminder__main" @click=${() => this.openReminder(entityId, item.uid)}>
                  <span class="reminder__title">${item.summary}</span>
                  <span class="reminder__meta">
                    ${due ? html`<span class=${due.overdue ? "reminder__due reminder__due--overdue" : "reminder__due"}>${due.text}</span>` : nothing}
                    <span>${lists.get(entityId)?.name ?? entityId}</span>
                  </span>
                </button>
                ${person && filter === ALL ? html`<fp-avatar .member=${person} size="xs"></fp-avatar>` : nothing}
              </li>`;
            }
          )}
        </ul>
      </section>`
    )}`;
  }

  private openReminder(entityId: string | null, uid: string | null): void {
    const filter = this.currentFilter;
    this.sheet = { type: "reminder", entityId, uid, memberId: filter === ALL ? null : filter };
  }

  private openReward(): void {
    const filter = this.currentFilter;
    this.sheet = { type: "reward", id: null, memberId: filter === ALL ? null : filter };
  }

  render() {
    const t = this.t;
    const store = this.store;
    const stars = this.weekStars();
    const hasChores = store.chores.length > 0;
    const board = this.wide && this.view === "today" && hasChores;
    const rewards = this.view === "rewards";
    const reminders = this.view === "reminders";
    return html`<div class="stack stack--wide">
        <header class="page-head">
          <h1>${t("chores.title")}</h1>
          ${reminders
            ? html`<span class="page-head__actions">
                <button type="button" class="icon-btn icon-btn--primary" aria-label=${t("reminders.new")} @click=${() => this.openReminder(null, null)}>${icon(mdiPlus)}</button>
              </span>`
            : store.canManage
            ? html`<span class="page-head__actions">
                <button
                type="button"
                class="icon-btn icon-btn--primary"
                aria-label=${t(rewards ? "rewards.new" : "chores.new")}
                @click=${() => (rewards ? this.openReward() : (this.sheet = { type: "chore", id: null }))}
              >
                ${icon(mdiPlus)}
              </button>
              </span>`
            : nothing}
        </header>
        ${board ? nothing : this.familyRow(stars)}
        <div class="segments segments--compact" role="radiogroup" aria-label=${t("chores.title")}>
          ${VIEWS.map(
            (v) => html`<label class="segment">
              <input type="radio" name="chores-view" .checked=${this.view === v} @change=${() => this.setView(v)} />
              <span>${t(`chores.view.${v}`)}</span>
            </label>`
          )}
        </div>
        ${this.message ? html`<div class="notice" role="status"><p>${this.message}</p></div>` : nothing}
        ${store.error
          ? html`<div class="notice notice--error" role="alert">
              <p>${t(rewards ? "rewards.error" : "chores.error")} (${store.error})</p>
              <button type="button" class="btn btn--small" @click=${() => store.dismissError()}>${t("common.ok")}</button>
            </div>`
          : nothing}
        ${reminders
          ? this.remindersView()
          : rewards
          ? this.rewardsView()
          : !hasChores
            ? html`<div class="placeholder placeholder--compact">
                <span class="placeholder__icon tile--chores" aria-hidden="true">🧹</span>
                <h2>${t("chores.empty_title")}</h2>
                <p>${t("chores.empty_text")}</p>
                ${store.canManage
                  ? html`<button type="button" class="btn btn--primary" @click=${() => (this.sheet = { type: "chore", id: null })}>${icon(mdiPlus)} ${t("chores.new")}</button>`
                  : nothing}
              </div>`
            : board
              ? this.board(stars)
              : this.view === "today"
                ? this.todayView()
                : this.view === "week"
                  ? this.weekView()
                  : this.allView()}
      </div>
      ${this.sheetElement()} ${this.dragGhost()} ${this.moveSheet()}`;
  }

  /** The open sheet; a new element per sheet so its fields start fresh */
  private sheetElement() {
    const sheet = this.sheet;
    if (!sheet) return nothing;
    const closed = () => (this.sheet = undefined);
    const key = JSON.stringify(sheet);
    if (sheet.type === "reminder")
      return keyed(
        key,
        html`<fp-reminder-sheet .store=${this.store} .t=${this.t} .entityId=${sheet.entityId} .uid=${sheet.uid} .memberId=${sheet.memberId} @closed=${closed}></fp-reminder-sheet>`
      );
    if (sheet.type === "chore")
      return keyed(
        key,
        html`<fp-chore-editor .store=${this.store} .t=${this.t} .choreId=${sheet.id} .presetAssignee=${sheet.assigneeId} @closed=${closed} @saved=${this.saved}></fp-chore-editor>`
      );
    return keyed(key, html`<fp-reward-editor .store=${this.store} .t=${this.t} .rewardId=${sheet.id} .presetMember=${sheet.memberId ?? null} @closed=${closed}></fp-reward-editor>`);
  }
}
