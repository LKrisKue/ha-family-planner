import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import { TAB_PATHS, TABS, type Tab } from "../lib/constants.ts";
import { createTranslator, type Translate } from "../shared/i18n.ts";
import {
  icon,
  mdiBroom,
  mdiCalendarMonth,
  mdiCart,
  mdiCog,
  mdiHome,
  mdiSilverwareForkKnife,
} from "../shared/icons.ts";
import { PlannerStore } from "../shared/store.ts";
import type { HomeAssistant, PanelInfo, Route } from "../shared/types.ts";
import type { FpSheet } from "../components/fp-sheet.ts";
import { base } from "../styles/base.ts";
import { tokens } from "../styles/tokens.ts";
import { emptyProfile, profileFields, type ProfileDraft } from "./profile-form.ts";

const TAB_ICONS: Record<(typeof TABS)[number], string> = {
  today: mdiHome,
  calendar: mdiCalendarMonth,
  meals: mdiSilverwareForkKnife,
  shopping: mdiCart,
  chores: mdiBroom,
};

const WIDE = 900;

/**
 * The "Familie" panel in Home Assistant's sidebar.
 * Home Assistant sets hass, narrow, route and panel.
 */
export class FamilyPlannerPanel extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) route?: Route;
  @property({ attribute: false }) panel?: PanelInfo;

  @state() private wide = false;
  @state() private localTab: Tab = "today";
  @state() private switcherOpen = false;
  /** New sheet element after closing: a shared device without profile is asked again */
  @state() private switcherKey = 0;
  @state() private onboarding: ProfileDraft = { ...emptyProfile(), role: "adult" };

  private store = new PlannerStore();
  private resize = new ResizeObserver(([entry]) => (this.wide = entry.contentRect.width >= WIDE));
  private t: Translate = createTranslator("de");

  static styles = [
    tokens,
    base,
    css`
      :host {
        display: block;
        min-height: 100%;
        background: var(--bg);
        color: var(--ink);
        font-family: var(--font-text);
      }
      /* Header like the other panels (and "Heizung"): card colour, hairline, title, section switch */
      .topbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: var(--sp-3) var(--sp-5);
        min-height: 56px;
        padding: var(--sp-2) var(--sp-5);
        background: var(--app-header-background-color, var(--surface));
        color: var(--app-header-text-color, var(--ink));
        border-bottom: 1px solid var(--border);
      }
      .menu:has(:not(:defined)) { display: none; }
      .menu { margin-left: calc(-1 * var(--sp-3)); }
      .topbar__family {
        flex: 1;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .topbar__settings {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: inherit;
        cursor: pointer;
      }
      .topbar__settings svg { width: 24px; height: 24px; }
      .topbar__settings[aria-current="page"] { background: var(--surface-2); color: var(--accent); }
      .topbar__settings:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
      .topbar__me {
        padding: 2px;
        border: 0;
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }

      /* Wide: section switch in the header */
      .tabs { display: flex; gap: var(--sp-1); padding: var(--sp-1); border-radius: 12px; background: var(--surface-2); }
      .tabs__btn {
        display: inline-flex;
        align-items: center;
        gap: var(--sp-2);
        min-height: 38px;
        padding: 0 var(--sp-4);
        border: 0;
        border-radius: 9px;
        background: none;
        color: var(--ink-soft);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      .tabs__btn svg { width: 20px; height: 20px; }
      .tabs__btn[aria-current="page"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 2px rgb(0 0 0 / 0.12); }
      .tabs__btn[aria-current="page"] svg { color: var(--accent); }

      .content {
        width: 100%;
        max-width: 760px;
        margin: 0 auto;
        padding: var(--sp-2) var(--sp-4) var(--sp-7);
        min-height: calc(100vh - 56px - var(--tabbar-h));
        container: planner / inline-size;
      }
      .content--wide { max-width: 1400px; }

      /* Narrow: tab bar at the bottom, big targets for children */
      .tabbar {
        position: sticky;
        bottom: 0;
        z-index: 3;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        min-height: var(--tabbar-h);
        padding: var(--sp-1) var(--sp-2) env(safe-area-inset-bottom);
        border-top: 1px solid var(--border);
        background: var(--app-header-background-color, var(--surface));
      }
      .tabbar__btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        border: 0;
        background: none;
        color: var(--ink-soft);
        font: inherit;
        font-weight: 500;
        font-size: var(--fs-small);
        cursor: pointer;
      }
      .tabbar__icon {
        display: grid;
        place-items: center;
        width: 56px;
        height: 32px;
        border-radius: var(--r-pill);
      }
      .tabbar__icon svg { width: 24px; height: 24px; }
      .tabbar__btn[aria-current="page"] { color: var(--ink); font-weight: 600; }
      .tabbar__btn[aria-current="page"] svg { color: var(--accent); }
      .tabbar__btn[aria-current="page"] .tabbar__icon { background: var(--accent-soft); }

      .loading {
        display: grid;
        place-content: center;
        justify-items: center;
        gap: var(--sp-3);
        min-height: 70vh;
        color: var(--ink-soft);
        font-family: var(--font-display);
        font-weight: 500;
      }
      .loading span { font-size: 56px; animation: bob 1.2s ease-in-out infinite; }
      .welcome { max-width: 560px; margin: 0 auto; padding: var(--sp-5) var(--sp-4) var(--sp-7); }
      .welcome h1 { font-size: var(--fs-hero); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    this.resize.observe(this);
    if (this.hass) this.store.connect(this.hass);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
    this.resize.disconnect();
    this.store.disconnect();
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("hass") && this.hass) {
      const language = this.hass.locale?.language ?? this.hass.language ?? "de";
      if (!changed.get("hass") || (changed.get("hass") as HomeAssistant | undefined)?.language !== this.hass.language) {
        this.t = createTranslator(language);
      }
      this.store.connect(this.hass);
    }
    this.toggleAttribute("wide", this.wide);
  }

  // ─── Navigation (part of the address: /familie/einkauf) ─────────────────

  private get tab(): Tab {
    if (!this.route) return this.localTab;
    const segment = this.route.path.split("/").filter(Boolean)[0];
    const found = (Object.entries(TAB_PATHS) as [Tab, string][]).find(([, path]) => path === segment);
    return found ? found[0] : "today";
  }

  private go(tab: Tab): void {
    this.localTab = tab;
    if (this.route && this.panel) {
      history.pushState(null, "", `/${this.panel.url_path}/${TAB_PATHS[tab]}`);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
    window.scrollTo(0, 0);
  }

  // ─── Pieces ──────────────────────────────────────────────────────────────

  private tabButtons(kind: "tabs" | "tabbar") {
    const current = this.tab;
    return TABS.map((id) => {
      const active = current === id;
      if (kind === "tabs") {
        return html`<button type="button" class="tabs__btn" aria-current=${active ? "page" : "false"} @click=${() => this.go(id)}>
          ${icon(TAB_ICONS[id])}<span>${this.t(`tab.${id}`)}</span>
        </button>`;
      }
      return html`<button type="button" class="tabbar__btn" aria-current=${active ? "page" : "false"} @click=${() => this.go(id)}>
        <span class="tabbar__icon">${icon(TAB_ICONS[id])}</span>
        <span>${this.t(`tab.${id}`)}</span>
      </button>`;
    });
  }

  private view() {
    const tab = this.tab;
    const props = { store: this.store, t: this.t };
    if (tab === "today")
      return html`<fp-today-view .store=${props.store} .t=${props.t}></fp-today-view>`;
    if (tab === "shopping") return html`<fp-shopping-view .store=${props.store} .t=${props.t}></fp-shopping-view>`;
    if (tab === "meals") return html`<fp-meals-view .store=${props.store} .t=${props.t} ?wide=${this.wide}></fp-meals-view>`;
    if (tab === "calendar") return html`<fp-calendar-view .store=${props.store} .t=${props.t} ?wide=${this.wide}></fp-calendar-view>`;
    if (tab === "settings") return html`<fp-settings-view .store=${props.store} .t=${props.t}></fp-settings-view>`;
    if (tab === "family")
      return html`<fp-family-view .store=${props.store} .t=${props.t} @switch-profile=${() => (this.switcherOpen = true)}></fp-family-view>`;
    return html`<fp-chores-view .store=${props.store} .t=${props.t} ?wide=${this.wide}></fp-chores-view>`;
  }

  private switcher() {
    if (!this.switcherOpen && !this.store.needsProfile) return nothing;
    const t = this.t;
    const store = this.store;
    const forced = store.needsProfile;
    return keyed(this.switcherKey, html`
      <fp-sheet
        .heading=${t("switcher.title")}
        .closeLabel=${t("common.close")}
        @closed=${() => {
          this.switcherOpen = false;
          this.switcherKey++;
        }}
      >
        ${forced ? html`<p class="help-text">${t("switcher.pick")}</p>` : nothing}
        <div class="switcher-grid">
          ${store.members.map(
            (m) => html`<button
              type="button"
              class="switcher-btn"
              aria-pressed=${store.active?.id === m.id ? "true" : "false"}
              @click=${() => {
                store.setActive(m.id);
                this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
              }}
            >
              <fp-avatar .member=${m} size="l" ?active=${store.active?.id === m.id}></fp-avatar>
              <span class="switcher-btn__name">${m.name}</span>
              ${m.id === store.me?.id ? html`<span class="switcher-btn__hint">${t("switcher.you")}</span>` : nothing}
            </button>`
          )}
        </div>
      </fp-sheet>
    `);
  }

  /** First start: the first person creates their own adult profile */
  private welcome() {
    const t = this.t;
    return html`<div class="welcome stack stack--wide">
      <header class="stack">
        <h1>${t("onboarding.title")}</h1>
        <p class="help-text">${t("onboarding.text")}</p>
      </header>
      <form
        class="stack"
        @submit=${async (e: Event) => {
          e.preventDefault();
          if (!this.onboarding.name.trim()) return;
          await this.store.saveMember({ ...this.onboarding, name: this.onboarding.name.trim(), role: "adult" }).catch(() => {});
        }}
      >
        ${profileFields(t, this.onboarding, (next) => (this.onboarding = next), { manage: false })}
        ${this.store.error ? html`<p class="error-text" role="alert">${t("family.error", { message: this.store.error })}</p>` : nothing}
        <button class="btn btn--primary" ?disabled=${!this.onboarding.name.trim()}>${t("onboarding.create")}</button>
      </form>
    </div>`;
  }

  render() {
    const t = this.t;
    const store = this.store;
    const menu = html`<span class="menu"><ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button></span>`;

    if (store.fatal) {
      return html`<div class="topbar">${menu}</div>
        <div class="placeholder">
          <h2>${t("common.error", { message: store.fatal })}</h2>
          <button class="btn" @click=${() => location.reload()}>${t("common.retry")}</button>
        </div>`;
    }
    if (!store.data) {
      return html`<div class="topbar">${menu}</div>
        <div class="loading" role="status"><span aria-hidden="true">🦊</span>${t("common.loading")}</div>`;
    }
    if (!store.hasAdult) {
      return html`<div class="topbar">${menu}<h1 class="topbar__family">${store.data.family.name}</h1></div>
        ${this.welcome()}`;
    }

    const active = store.active;
    return html`
      <div class="topbar">
        ${this.narrow ? menu : nothing}
        <h1 class="topbar__family">${store.data.family.name}</h1>
        ${this.wide ? html`<nav class="tabs" aria-label=${t("nav.label")}>${this.tabButtons("tabs")}</nav>` : nothing}
        ${store.canManage
          ? html`<button
              type="button"
              class="topbar__settings"
              @click=${() => this.go("settings")}
              aria-label=${t("settings.title")}
              aria-current=${this.tab === "settings" ? "page" : "false"}
            >
              ${icon(mdiCog)}
            </button>`
          : nothing}
        <button
          type="button"
          class="topbar__me"
          @click=${() => this.go("family")}
          aria-label=${`${t("tab.family")} – ${active?.name ?? ""}`}
          aria-current=${this.tab === "family" ? "page" : "false"}
        >
          ${active ? html`<fp-avatar .member=${active} size="s" ?active=${this.tab === "family"}></fp-avatar>` : nothing}
        </button>
      </div>
      <main
        class="content ${["calendar", "today", "meals", "chores", "settings"].includes(this.tab) ? "content--wide" : ""}"
        @navigate=${(e: CustomEvent<string>) => this.go((Object.keys(TAB_PATHS) as Tab[]).find((id) => TAB_PATHS[id] === e.detail) ?? "today")}
      >
        ${this.view()}
      </main>
      ${this.wide ? nothing : html`<nav class="tabbar" aria-label=${t("nav.label")}>${this.tabButtons("tabbar")}</nav>`}
      ${this.switcher()}
    `;
  }
}
