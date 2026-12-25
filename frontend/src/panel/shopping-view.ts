import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { CATEGORIES, categoryEmoji, categoryRank } from "../lib/shopping.ts";
import { parseShoppingInput } from "../lib/quantity.ts";
import { icon, mdiCheck, mdiClose, mdiDelete, mdiPlus, mdiShareVariant, mdiSync, mdiTagRemove } from "../shared/icons.ts";
import type { Member, ShoppingItem, Suggestion } from "../shared/types.ts";
import type { FpSheet } from "../components/fp-sheet.ts";
import { base } from "../styles/base.ts";
import { StoreElement } from "./store-element.ts";

const MAX_CHIPS = 10;

export class ShoppingView extends StoreElement {
  @state() private input = "";
  @state() private editing?: ShoppingItem;
  @state() private copied = false;
  @state() private syncOpen = false;
  /** Suggestions show an × to remove them */
  @state() private editChips = false;
  // Fields of the edit sheet
  @state() private editName = "";
  @state() private editQuantity = "";
  @state() private editCategory = "other";

  static styles = [
    base,
    css`
      :host { display: block; }
    `,
  ];

  // ─── Derived ─────────────────────────────────────────────────────────────

  private get open(): ShoppingItem[] {
    return this.store.shopping.filter((i) => !i.checked).sort((a, b) => a.created_at.localeCompare(b.created_at));
  }

  private get trolley(): ShoppingItem[] {
    return this.store.shopping
      .filter((i) => i.checked)
      .sort((a, b) => (b.checked_at ?? "").localeCompare(a.checked_at ?? ""));
  }

  /** Open items by category, in walking order */
  private groups(open: ShoppingItem[]): [string, ShoppingItem[]][] {
    const map = new Map<string, ShoppingItem[]>();
    for (const i of open) map.set(i.category, [...(map.get(i.category) ?? []), i]);
    return [...map.entries()].sort(([a], [b]) => categoryRank(a) - categoryRank(b));
  }

  /** Matching suggestions while typing, otherwise the most frequent – minus what's already open */
  private chips(open: ShoppingItem[], query: string): Suggestion[] {
    const openNames = new Set(open.map((i) => i.name.toLowerCase()));
    const starts = (s: Suggestion) => (query && s.key.startsWith(query) ? 1 : 0);
    return this.store.suggestions
      .filter((s) => !openNames.has(s.key) && (!query || s.key.includes(query)))
      .sort((a, b) => starts(b) - starts(a) || b.use_count - a.use_count)
      .slice(0, MAX_CHIPS);
  }

  // ─── Actions ─────────────────────────────────────────────────────────────

  private submit(e: Event): void {
    e.preventDefault();
    const text = this.input.trim();
    if (!text) return;
    this.input = "";
    this.store.addText(text).catch(() => {
      this.input = text; // keep what was typed so nothing is lost
    });
  }

  private pickChip(s: Suggestion): void {
    // A typed amount is kept: "2 Ban" + chip "Bananen" → 2 Bananen
    const { quantity } = parseShoppingInput(this.input);
    this.input = "";
    this.store.addEntries([{ name: s.name, quantity, category: s.category }]).catch(() => {});
  }

  private async share(groups: [string, ShoppingItem[]][]): Promise<void> {
    const text = [
      this.t("shopping.title"),
      ...groups.flatMap(([category, list]) => [
        "",
        `${categoryEmoji(category)} ${this.t(`category.${category}`)}`,
        ...list.map((i) => `– ${i.name}${i.quantity ? ` (${i.quantity})` : ""}`),
      ]),
    ].join("\n");
    if (navigator.share) {
      navigator.share({ text }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    } catch {
      // Clipboard blocked – nothing else to do
    }
  }

  private edit(item: ShoppingItem): void {
    this.editing = item;
    this.editName = item.name;
    this.editQuantity = item.quantity ?? "";
    this.editCategory = item.category;
  }

  private closeSheet(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }

  private saveEdit(e: Event): void {
    e.preventDefault();
    const item = this.editing;
    if (!item || !this.editName.trim()) return;
    this.store
      .updateItem(item.id, { name: this.editName.trim(), quantity: this.editQuantity.trim() || null, category: this.editCategory })
      .catch(() => {});
    this.closeSheet();
  }

  // ─── Rendering ───────────────────────────────────────────────────────────

  private row(item: ShoppingItem, member: Member | undefined) {
    const t = this.t;
    return html`
      <li class="item ${item.checked ? "item--checked" : ""}">
        <button
          type="button"
          class="check"
          aria-pressed=${item.checked ? "true" : "false"}
          aria-label=${t(item.checked ? "shopping.uncheck" : "shopping.check", { name: item.name })}
          @click=${() => this.store.toggle(item)}
        >
          ${icon(mdiCheck)}
        </button>
        <button type="button" class="item__body" @click=${() => this.edit(item)}>
          <span class="item__name">${item.name}</span>
          ${item.quantity ? html`<span class="item__qty">${item.quantity}</span>` : nothing}
        </button>
        ${member
          ? html`<span class="item__who" title=${t("shopping.added_by", { name: member.name })}>
              <fp-avatar .member=${member} size="xs"></fp-avatar>
            </span>`
          : nothing}
      </li>
    `;
  }

  private editSheet() {
    const t = this.t;
    const item = this.editing;
    if (!item) return nothing;
    const learned = this.store.suggestions.some((s) => s.key === item.name.toLowerCase());
    return html`
      <fp-sheet .heading=${t("shopping.edit")} .closeLabel=${t("common.close")} @closed=${() => (this.editing = undefined)}>
        <form class="stack" @submit=${this.saveEdit}>
          <label class="field">
            <span class="field__label">${t("shopping.name")}</span>
            <input class="input" .value=${this.editName} maxlength="80" @input=${(e: InputEvent) => (this.editName = (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field">
            <span class="field__label">${t("shopping.quantity")}</span>
            <input
              class="input"
              .value=${this.editQuantity}
              maxlength="30"
              placeholder=${t("shopping.quantity_example")}
              @input=${(e: InputEvent) => (this.editQuantity = (e.target as HTMLInputElement).value)}
            />
          </label>
          <fieldset class="field">
            <legend class="field__label">${t("shopping.category")}</legend>
            <div class="category-grid">
              ${CATEGORIES.map(
                (c) => html`
                  <label class="category-option">
                    <input type="radio" name="category" .checked=${this.editCategory === c.id} @change=${() => (this.editCategory = c.id)} />
                    <span><span aria-hidden="true">${c.emoji}</span>${t(`category.${c.id}`)}</span>
                  </label>
                `
              )}
            </div>
          </fieldset>
          <button class="btn btn--primary" ?disabled=${!this.editName.trim()}>${t("shopping.save")}</button>
          <div class="btn-row btn-row--center">
            <button
              type="button"
              class="btn btn--danger btn--small"
              @click=${() => {
                this.store.removeItem(item.id).catch(() => {});
                this.closeSheet();
              }}
            >
              ${icon(mdiDelete)} ${t("shopping.delete")}
            </button>
            ${learned
              ? html`<button
                  type="button"
                  class="btn btn--quiet btn--small"
                  @click=${() => {
                    this.store.forgetSuggestion(item.name.toLowerCase()).catch(() => {});
                    this.closeSheet();
                  }}
                >
                  ${icon(mdiTagRemove)} ${t("shopping.forget")}
                </button>`
              : nothing}
          </div>
        </form>
      </fp-sheet>
    `;
  }

  render() {
    const t = this.t;
    const store = this.store;
    const open = this.open;
    const trolley = this.trolley;
    const groups = this.groups(open);
    const query = parseShoppingInput(this.input).name.toLowerCase();
    const chips = this.chips(open, query);

    return html`
      <div class="stack stack--wide">
        <header class="page-head">
          <div>
            <h1>${t("shopping.title")}</h1>
            ${open.length ? html`<p class="page-head__info">${t("shopping.open_count", { n: open.length })}</p>` : nothing}
            ${this.store.shoppingSyncName
              ? html`<p class="page-head__sync">${icon(mdiSync)} ${t("shopping.sync.active", { name: this.store.shoppingSyncName })}</p>`
              : nothing}
          </div>
          <span class="page-head__actions">
          ${this.store.canManage
            ? html`<button type="button" class="icon-btn" aria-label=${t("shopping.sync.title")} @click=${() => (this.syncOpen = true)}>${icon(mdiSync)}</button>`
            : nothing}
          ${open.length
            ? html`<button
                type="button"
                class="icon-btn"
                @click=${() => this.share(groups)}
                aria-label=${this.copied ? t("shopping.copied") : t("shopping.share")}
              >
                ${icon(this.copied ? mdiCheck : mdiShareVariant)}
              </button>`
            : nothing}
          </span>
        </header>
        ${this.syncOpen
          ? html`<fp-shopping-sync .store=${this.store} .t=${this.t} @closed=${() => (this.syncOpen = false)}></fp-shopping-sync>`
          : nothing}

        <div class="stack">
          <form class="shopping-input" @submit=${this.submit}>
            <input
              class="input"
              .value=${this.input}
              placeholder=${t("shopping.input")}
              aria-label=${t("shopping.input")}
              aria-describedby="shopping-help"
              enterkeyhint="done"
              autocomplete="off"
              maxlength="500"
              @input=${(e: InputEvent) => (this.input = (e.target as HTMLInputElement).value)}
            />
            <button class="icon-btn icon-btn--primary" ?disabled=${!this.input.trim()} aria-label=${t("shopping.add")}>
              ${icon(mdiPlus)}
            </button>
          </form>
          <p id="shopping-help" class="help-text">${t("shopping.input_help")}</p>

          ${chips.length
            ? html`<div class="chips" role="group" aria-label=${t(query ? "shopping.matching" : "shopping.frequent")}>
                  ${repeat(
                    chips,
                    (s) => s.key,
                    (s) =>
                      this.editChips
                        ? html`<button
                            type="button"
                            class="chip chip--remove"
                            aria-label=${t("shopping.chips.remove", { name: s.name })}
                            @click=${() => this.store.forgetSuggestion(s.key).catch(() => {})}
                          >
                            ${s.name}${icon(mdiClose)}
                          </button>`
                        : html`<button type="button" class="chip" @click=${() => this.pickChip(s)}>
                            <span aria-hidden="true">${categoryEmoji(s.category)}</span>${s.name}
                          </button>`
                  )}
                </div>
                <button type="button" class="link-btn chips-edit" aria-pressed=${this.editChips ? "true" : "false"} @click=${() => (this.editChips = !this.editChips)}>
                  ${t(this.editChips ? "shopping.chips.done" : "shopping.chips.edit")}
                </button>`
            : nothing}
        </div>

        ${store.error
          ? html`<div class="notice notice--error" role="alert">
              <p>${t("shopping.error")}</p>
              <button type="button" class="btn btn--small" @click=${() => store.dismissError()}>${t("common.ok")}</button>
            </div>`
          : nothing}

        ${open.length === 0
          ? html`<div class="placeholder placeholder--compact">
              <span class="placeholder__icon tile--shopping" aria-hidden="true">🛒</span>
              <h2>${t("shopping.empty_title")}</h2>
              <p>${t("shopping.empty_text")}</p>
              <p class="help-text">${t("shopping.assist_hint")}</p>
            </div>`
          : nothing}

        ${groups.map(
          ([category, list]) => html`
            <section class="group">
              <h2 class="group__title"><span aria-hidden="true">${categoryEmoji(category)}</span>${t(`category.${category}`)}</h2>
              <ul class="item-list">
                ${repeat(list, (i) => i.id, (i) => this.row(i, store.member(i.added_by)))}
              </ul>
            </section>
          `
        )}

        ${trolley.length
          ? html`<section class="group group--trolley">
              <h2 class="group__title"><span aria-hidden="true">🛒</span>${t("shopping.in_trolley")} (${trolley.length})</h2>
              <ul class="item-list">
                ${repeat(trolley, (i) => i.id, (i) => this.row(i, store.member(i.checked_by)))}
              </ul>
              <button type="button" class="btn btn--small" @click=${() => store.clearChecked().catch(() => {})}>
                ${icon(mdiDelete)} ${t("shopping.clear_checked")}
              </button>
            </section>`
          : nothing}
      </div>
      ${this.editSheet()}
    `;
  }
}
