import { css } from "lit";

/** Week plan (list and grid), recipe cards, recipe sheet. From the web app, adapted to Home Assistant. */
export const mealsStyles = css`
.badge {
  padding: 1px 10px;
  border-radius: var(--r-pill);
  background: var(--accent);
  color: var(--on-accent);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-small);
}
.section-head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
.stepper { display: inline-flex; align-items: center; gap: var(--sp-2); }
.stepper__value {
  min-width: 2ch;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-title);
  text-align: center;
}
.item--skipped .item__name { color: var(--ink-soft); }
.item__body--static { cursor: default; }
.item__note { flex-basis: 100%; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.day-list { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; }
.day {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-3) var(--sp-3) var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  border: var(--stroke) solid transparent;
  box-shadow: var(--shadow-sm);
}
.day--today { border-color: var(--accent); box-shadow: var(--shadow-md); }
.day--past { opacity: 0.6; }
.day__head {
  display: flex;
  align-items: baseline;
  gap: var(--sp-2);
  font-size: var(--fs-large);
}
.day__date { color: var(--ink-soft); font-family: var(--font-text); font-weight: 600; font-size: var(--fs-body); }
.day__head .badge { align-self: center; margin-left: auto; }
.slot {
  display: grid;
  grid-template-columns: 4.5rem 1fr;
  align-items: center;
  gap: var(--sp-2);
  min-height: 52px;
  padding: var(--sp-1) var(--sp-2) var(--sp-1) 0;
  border: 0;
  border-radius: var(--r-field);
  background: none;
  text-align: left;
  cursor: pointer;
}
.slot + .slot { border-top: 1.5px solid var(--surface-2); border-radius: 0; }
.slot__label { color: var(--ink-soft); font-weight: 600; font-size: 0.9375rem; }
.slot__meal { display: flex; align-items: center; gap: var(--sp-2); min-width: 0; }
.slot__emoji { font-size: 28px; line-height: 1; }
.slot__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.slot__meal--empty { color: var(--ink-soft); font-weight: 600; }
.slot--empty .slot__meal--empty svg { font-size: 18px; }
.pick-list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  max-height: 40dvh;
  overflow-y: auto;
  padding: 2px 2px 6px;
}
.pick-option { position: relative; }
.pick-option input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
.pick-option > span {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-height: 52px;
  padding: 0 var(--sp-3);
  border-radius: var(--r-field);
  border: var(--stroke) solid transparent;
  background: var(--surface);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-large);
}
.pick-option__emoji { font-size: 26px; }
.pick-option input:checked + span { border-color: var(--border); box-shadow: var(--shadow-sm); }
.pick-option input:focus-visible + span { outline: 3px solid var(--accent); outline-offset: 2px; }
.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: var(--sp-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.recipe-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--sp-1);
  width: 100%;
  height: 100%;
  padding: var(--sp-4);
  border: var(--stroke) solid transparent;
  border-radius: var(--r-card);
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.recipe-card:active { border-color: var(--border); }
.recipe-card__emoji { font-size: 48px; line-height: 1.1; margin-bottom: var(--sp-2); }
.recipe-card__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.recipe-card__meta { display: inline-flex; align-items: center; gap: 4px; color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.recipe-hero { display: flex; align-items: center; gap: var(--sp-4); }
.recipe-hero__emoji {
  display: grid;
  place-items: center;
  width: 88px;
  height: 88px;
  border-radius: 28px;
  background: var(--area-meals);
  font-size: 54px;
}
.recipe-hero__meta { display: inline-flex; align-items: center; gap: var(--sp-1); color: var(--ink-soft); font-weight: 600; }
.ingredient-list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: var(--sp-2) var(--sp-4);
  list-style: none;
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.ingredient-list li { display: grid; grid-template-columns: 5.5rem 1fr; gap: var(--sp-3); padding: var(--sp-2) 0; }
.ingredient-list li + li { border-top: 1.5px solid var(--surface-2); }
.ingredient-list__qty { font-weight: 600; text-align: right; }
.steps { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; counter-reset: step; }
.steps li { display: grid; grid-template-columns: 2.25rem 1fr; gap: var(--sp-3); counter-increment: step; }
.steps li::before {
  content: counter(step);
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: var(--stroke) solid var(--border);
  font-family: var(--font-display);
  font-weight: 600;
}
.week-grid {
  display: grid;
  grid-template-columns: 5.5rem repeat(7, minmax(110px, 1fr));
  gap: var(--sp-2);
  overflow-x: auto;
  padding: 2px 2px var(--sp-3);
}
.week-grid__day {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px var(--sp-2);
  padding: var(--sp-2) var(--sp-1);
}
.week-grid__day strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.week-grid__day span:not(.badge) { color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.week-grid__day--past { opacity: 0.55; }
.week-grid__slot {
  display: flex;
  align-items: center;
  color: var(--ink-soft);
  font-weight: 600;
}
.week-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: var(--sp-1);
  min-height: 150px;
  padding: var(--sp-3);
  border: var(--stroke) solid transparent;
  border-radius: var(--r-card);
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.week-cell--empty {
  align-items: center;
  justify-content: center;
  background: transparent;
  border: var(--stroke) dashed color-mix(in srgb, var(--ink) 25%, transparent);
  color: var(--ink-soft);
  font-size: 26px;
}
.week-cell--empty:hover { border-color: var(--border); color: var(--ink); }
.week-cell--today { border-color: var(--accent); box-shadow: var(--shadow-md); }
.week-cell--today.week-cell--empty { border-style: dashed; box-shadow: none; border-color: color-mix(in srgb, var(--accent) 60%, transparent); }
.week-cell--past { opacity: 0.55; }
.week-cell__emoji { font-size: 44px; line-height: 1.1; }
.week-cell__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-large);
  line-height: 1.2;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  hyphens: auto;
  overflow-wrap: anywhere;
}
.week-cell__meta { margin-top: auto; color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
@container planner (min-width: 860px) {
.recipe-grid { grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); }
}
.import-box {
  padding: var(--sp-3) var(--sp-4) var(--sp-4);
  border-radius: var(--r-card);
  border: var(--stroke) dashed color-mix(in srgb, var(--ink) 30%, transparent);
}
.heart { margin-left: auto; color: var(--ink-soft); }
.heart--on { color: #E0245E; }
.recipe-card { position: relative; }
.recipe-card__heart { position: absolute; top: var(--sp-3); right: var(--sp-3); font-size: 18px; }
.segments--inline { align-self: flex-start; }
.segments--inline .segment { flex: none; }
.pick-option__text { display: flex; flex-direction: column; line-height: 1.2; }
.pick-option__text small { font-family: var(--font-text); font-weight: 600; font-size: var(--fs-small); color: var(--ink-soft); }
.list-status {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--ink-soft);
  font-family: var(--font-text);
  font-weight: 600;
  font-size: var(--fs-small);
}
.list-status--ok { color: color-mix(in srgb, #1F8A5B 85%, var(--ink)); }
@media (prefers-color-scheme: dark) {
:root[data-theme='system'] .list-status--ok { color: var(--area-shopping); }
}
.slot__text { display: flex; flex-direction: column; min-width: 0; }
.week-cell__meta { display: flex; flex-direction: column; gap: 2px; }
.day-picker { display: flex; align-items: center; gap: var(--sp-2); }
.day-picker__days { flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: var(--sp-1); }
.day-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-height: 56px;
  padding: var(--sp-1) 0;
  border: var(--stroke) solid transparent;
  border-radius: var(--r-field);
  background: var(--surface);
  color: var(--ink-soft);
  font-weight: 600;
  font-size: var(--fs-small);
  cursor: pointer;
}
.day-chip strong { font-family: var(--font-display); font-size: var(--fs-large); color: var(--ink); }
.day-chip--active { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.day-chip--active strong { color: var(--on-accent); }
.recipe-card, .slot, .week-cell, .pick-option span { font: inherit; color: inherit; }
.recipe-card { box-shadow: 0 0 0 1px var(--border); }
.week-cell, .slot { box-shadow: 0 0 0 1px var(--border); }
.week-cell--empty, .slot--empty { box-shadow: none; }
.list-status svg, .recipe-card__meta svg, .recipe-hero__meta svg, .link-btn svg { width: 1em; height: 1em; flex: none; }
.week-cell > svg { width: 28px; height: 28px; }
.slot__meal--empty svg { width: 1.1em; height: 1.1em; flex: none; }
.btn svg { width: 1.25em; height: 1.25em; flex: none; }
.stepper svg { width: 20px; height: 20px; }
.heart svg { width: 24px; height: 24px; }
.heart--on { color: #d6336c; }

/* Kita days: lunch is eaten there */
.kita-line { display: flex; align-items: center; gap: var(--sp-2); flex-wrap: wrap; margin: 0; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 500; }
.kita-line .link-btn, button.kita-line { padding: 0; border: 0; background: none; font: inherit; font-weight: 600; color: var(--accent); cursor: pointer; }
button.kita-line { align-self: flex-start; font-size: var(--fs-small); }
.kita-note { display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 1px 8px; border-radius: 999px; background: color-mix(in srgb, var(--danger, #c0392b) 14%, transparent); color: var(--danger, #c0392b); font-size: 0.75rem; font-weight: 600; }
.kita-slot { font-size: var(--fs-small); font-weight: 600; color: var(--ink-soft); }
.kita-slot--closed { display: block; color: var(--danger, #c0392b); }
.week-cell--away { border-style: dotted; background: transparent; }
.week-cell--closed { border-color: color-mix(in srgb, var(--danger, #c0392b) 60%, transparent); border-style: dashed; color: var(--danger, #c0392b); }
.slot--away .slot__meal--empty { color: var(--ink-soft); font-weight: 600; }
.slot--closed .slot__meal--empty { color: var(--danger, #c0392b); font-weight: 600; }
`;
