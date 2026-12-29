import { css } from "lit";

/** Start page: greeting with clock and weather, then one panel per area. */
export const homeStyles = css`
.home { display: flex; flex-direction: column; gap: var(--sp-5); padding-top: var(--sp-3); }
.home-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--sp-4);
}
.home-head__hello h1 { font-size: var(--fs-title); text-wrap: balance; }
.home-head__hello p { color: var(--ink-soft); font-weight: 600; margin-top: var(--sp-1); }
.home-head__now { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
.clock {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 2.5rem;
  line-height: 1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.weather { display: flex; align-items: center; gap: var(--sp-1); margin-top: var(--sp-2); white-space: nowrap; }
.weather span:first-child { font-size: 1.5em; line-height: 1; }
.weather strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.weather span:last-child { color: var(--ink-soft); font-weight: 600; }
.weather__range { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
@container planner (min-width: 860px) {
.home { gap: var(--sp-5); }
.home-head {
    align-items: center;
    padding: var(--sp-5) var(--sp-6);
    border-radius: var(--r-card);
    background: var(--surface);
    box-shadow: var(--shadow-sm);
  }
.home-head__hello h1 { font-size: var(--fs-hero); }
.home-head__hello p { font-size: var(--fs-large); }
.clock { font-size: 4rem; }
.weather strong { font-size: var(--fs-title); }
}
.home-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: var(--sp-4);
  align-items: start;
}
.panel {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.panel__head { display: flex; align-items: center; gap: var(--sp-3); }
.panel__head h2 { flex: 1; font-size: var(--fs-large); }
.panel__icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: var(--area);
  color: var(--ink);
  font-size: 20px;
}
.count-chip {
  padding: 2px 12px;
  border-radius: var(--r-pill);
  background: var(--accent-soft);
  color: var(--accent);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9375rem;
  white-space: nowrap;
}
.panel__empty { color: var(--ink-soft); padding: var(--sp-2) 0; }
.panel__more {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  align-self: flex-start;
  min-height: 40px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent);
  font-family: var(--font-display);
  font-weight: 600;
  cursor: pointer;
}
.agenda { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.agenda__item {
  display: grid;
  grid-template-columns: 6.5rem 1fr auto;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-3);
  border-radius: var(--r-field);
  background: var(--surface-2);
}
.agenda__when {
  display: flex;
  flex-direction: column;
  padding-right: var(--sp-3);
  border-right: 3px solid var(--event-color, var(--accent));
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--ink-soft);
}
.agenda__what { display: flex; flex-direction: column; min-width: 0; }
.agenda__what strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.agenda__what span { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.agenda__emoji { font-size: 32px; line-height: 1; }
.agenda__item--meal .agenda__when { border-right-color: var(--area-meals); }
.agenda__when small { color: var(--accent); font-size: var(--fs-small); }
.agenda__item--now { background: var(--surface); box-shadow: inset 0 0 0 var(--stroke) var(--accent), var(--shadow-sm); }
.tag-list { display: flex; flex-wrap: wrap; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--r-pill);
  background: var(--surface-2);
  font-weight: 600;
  font-size: 0.9375rem;
}
.tag--more { color: var(--ink-soft); }
.agenda__item--holiday .agenda__when { border-right-color: var(--holiday); }
.agenda__item--holiday strong { color: var(--holiday); }
.tile--calendar { --area: var(--area-calendar); }
.tile--shopping { --area: var(--area-shopping); }
.tile--meals { --area: var(--area-meals); }
.panel__icon svg { width: 20px; height: 20px; }
.panel__more svg { width: 18px; height: 18px; }
.home-head__hello h1 { font-weight: 600; }
.clock { font-weight: 500; }
.agenda__what strong { font-size: var(--fs-body); }
.agenda fp-avatar { flex: none; }

.checklist { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.checklist li + li { border-top: 1px solid var(--border); }
.checklist__row {
  display: flex; align-items: center; gap: var(--sp-3); width: 100%; min-height: 52px;
  padding: var(--sp-2) 0; border: 0; background: none; color: var(--ink); font: inherit; text-align: left; cursor: pointer;
}
.checklist__box {
  display: grid; place-items: center; flex: none; width: 26px; height: 26px; border-radius: 8px;
  border: 2px solid var(--border-strong); color: transparent; transition: background-color 150ms ease-out;
}
.checklist__box svg { width: 16px; height: 16px; }
.checklist__emoji { flex: none; font-size: 22px; line-height: 1; }
.checklist__title { flex: 1; min-width: 0; font-weight: 500; font-size: var(--fs-body); }
.checklist__anyone { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; }
.checklist__row--done .checklist__box { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.checklist__row--done .checklist__title { color: var(--ink-soft); text-decoration: line-through; }
.mini-boxes { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; }
.mini-boxes li { display: flex; flex-direction: column; gap: var(--sp-1); }
.mini-boxes strong { font-weight: 600; }
.mini-boxes__row { display: flex; align-items: flex-start; gap: var(--sp-2); color: var(--ink-soft); font-size: 0.9375rem; }
.mini-boxes__who { display: flex; flex: none; }
.mini-boxes__who fp-avatar + fp-avatar { margin-left: -8px; }

.reminder-due { display: block; margin-top: 2px; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; }
.reminder-due--overdue { color: var(--danger); font-weight: 600; }
.panel__action { margin-left: auto; }
.panel__head .count-chip + .panel__action { margin-left: var(--sp-2); }
`;
