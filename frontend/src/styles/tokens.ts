import { css } from "lit";

/**
 * Design "calm": a quiet, warm grey base, white cards with soft depth, hairline edges and one
 * muted petrol accent for everything that acts. Colour is reserved for people (member colours)
 * and for state, so a screen on the kitchen wall reads at a glance.
 * Set on the panel; custom properties inherit into every shadow root below it.
 * Dark follows Home Assistant's theme (attribute "dark" on the panel).
 */
export const tokens = css`
  :host {
    --bg: #efeeea;
    --surface: #ffffff;
    --surface-2: #f6f5f2;
    --ink: #1e2a28;
    --ink-soft: #56625f;
    --border: #dedbd4;
    --border-strong: #a8b0ad;
    --accent: #2a6b60;
    --accent-soft: #ddebe7;
    --on-accent: #ffffff;
    --on-color: #1e2a28;
    --danger: #b3263e;
    --holiday: #9e3a2e;
    --shadow-sm: 0 1px 2px rgb(30 42 40 / 0.06), 0 1px 1px rgb(30 42 40 / 0.04);
    --shadow-md: 0 1px 2px rgb(30 42 40 / 0.05), 0 8px 24px rgb(30 42 40 / 0.07);
    --area-calendar: #dce7f3;
    --area-meals: #f6e3d3;
    --area-shopping: #ddebe7;
    --area-chores: #e8e2f3;

    --font-display: "Manrope", system-ui, sans-serif;
    --font-text: "Atkinson Hyperlegible", system-ui, sans-serif;
    /* Perfect fourth, base 17 px – large enough for early readers */
    --fs-small: 0.8125rem;
    --fs-body: 1.0625rem;
    --fs-large: 1.25rem;
    --fs-title: 1.6875rem;
    --fs-hero: 2.25rem;

    --sp-1: 4px;
    --sp-2: 8px;
    --sp-3: 12px;
    --sp-4: 16px;
    --sp-5: 24px;
    --sp-6: 32px;
    --sp-7: 48px;

    --r-card: 20px;
    --r-field: 14px;
    --r-pill: 999px;
    --stroke: 1.5px;
    --target: 52px;
    --tabbar-h: 76px;
    color-scheme: light;
  }

  :host([dark]) {
    --bg: #121917;
    --surface: #1b2321;
    --surface-2: #232d2a;
    --ink: #e8eeec;
    --ink-soft: #a3b0ac;
    --border: #2e3a37;
    --border-strong: #5d6b67;
    --accent: #6cc0b1;
    --accent-soft: #1f3a35;
    --on-accent: #0e1a17;
    --danger: #ff8a9b;
    --holiday: #f09a8c;
    --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.3);
    --shadow-md: 0 1px 2px rgb(0 0 0 / 0.3), 0 8px 24px rgb(0 0 0 / 0.25);
    --area-calendar: #26384a;
    --area-meals: #45362a;
    --area-shopping: #1f3a35;
    --area-chores: #342e46;
    color-scheme: dark;
  }
`;
