import { css } from "lit";

/** Calendar lists, week columns and month grid – from the web app, adapted to Home Assistant. */
export const calendarStyles = css`
.family-row {
  display: flex;
  gap: var(--sp-4);
  margin: 0 calc(-1 * var(--sp-4));
  padding: var(--sp-2) var(--sp-4) var(--sp-3);
  overflow-x: auto;
  scrollbar-width: none;
}
.family-row__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-2);
  flex: none;
  min-width: 84px;
  padding: 6px 0 0;
  border: 0;
  background: none;
  cursor: pointer;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-body);
  color: var(--ink-soft);
}
.family-row__btn[aria-pressed='true'] { color: var(--ink); }
.family-row__btn:active fp-avatar { transform: scale(0.96); box-shadow: var(--shadow-sm); }
.link-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  padding: var(--sp-1) 0;
  border: 0;
  background: none;
  color: var(--ink);
  font-weight: 600;
  text-decoration: underline 2px;
  text-underline-offset: 3px;
  cursor: pointer;
}
.field-row { display: grid; grid-template-columns: auto 1fr; gap: var(--sp-4); align-items: end; }
.input--short { width: 100%; max-width: 160px; }
.textarea {
  min-height: auto;
  padding: var(--sp-3) var(--sp-4);
  font-size: var(--fs-body);
  line-height: 1.5;
  resize: vertical;
}
.week-nav { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
.week-nav__label { display: flex; flex-direction: column; align-items: center; text-align: center; }
.week-nav__label strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); }
.everyone-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  
  font-size: 40px;
  color: var(--ink);
}
.everyone-icon--active { outline: 3px solid var(--accent); outline-offset: 3px; }
.member-picker { display: flex; flex-wrap: wrap; gap: var(--sp-3); padding-top: var(--sp-2); }
.member-pick {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-1);
  min-width: 72px;
  padding: var(--sp-1) 0;
  border: 0;
  background: none;
  font-family: var(--font-display);
  font-weight: 600;
  cursor: pointer;
}
.member-pick input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
.member-pick input:focus-visible ~ fp-avatar { outline: 3px solid var(--accent); outline-offset: 3px; }
.member-pick__order {
  position: absolute;
  top: 0;
  right: 6px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid var(--border);
  background: var(--accent);
  color: var(--on-accent);
  font-size: var(--fs-small);
}
.segments--wrap { flex-wrap: wrap; border-radius: var(--r-field); }
.segments--wrap .segment { flex: 1 1 40%; }
.icon-btn--small { width: 36px; height: 36px; font-size: 18px; }
.family-row--compact { gap: var(--sp-3); }
.family-row--compact .family-row__btn { min-width: 68px; font-size: 0.9375rem; }
.field-row--even { grid-template-columns: 1fr 1fr; align-items: start; }
.everyone-icon--small { width: 52px; height: 52px; font-size: 26px; }
.event-list { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.event {
  display: grid;
  grid-template-columns: 7.5rem 1fr auto;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  min-height: 60px;
  padding: var(--sp-3) var(--sp-3) var(--sp-3) var(--sp-4);
  border: 0;
  border-left: 4px solid var(--event-color, var(--accent));
  border-radius: var(--r-field);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  text-align: left;
  cursor: pointer;
}
.event--feed { cursor: default; background: var(--surface-2); box-shadow: none; }
.event--now { box-shadow: inset 0 0 0 var(--stroke) var(--accent), var(--shadow-sm); }
.event__time { font-family: var(--font-display); font-weight: 600; font-size: 0.9375rem; color: var(--ink-soft); font-variant-numeric: tabular-nums; }
.event__now {
  padding: 2px 10px;
  border-radius: var(--r-pill);
  background: var(--accent);
  color: var(--on-accent);
}
.event__main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.event__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.25; }
.event__flags { display: flex; flex-wrap: wrap; gap: 2px var(--sp-2); }
.event__flag { font-size: var(--fs-small); font-weight: 700; color: var(--ink-soft); }
.event__flag--clash { color: var(--danger, #b3261e); }
.cal-filters__cats { border: 0; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--sp-1); }
.event__meta { display: inline-flex; align-items: center; gap: 4px; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.event__people { display: flex; }
.event__people fp-avatar + fp-avatar { margin-left: -8px; }
.event--compact { grid-template-columns: 1fr; gap: 2px; min-height: 0; padding: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-3); }
.event--compact .event__title { font-size: var(--fs-body); hyphens: auto; overflow-wrap: anywhere; }
.event--compact .event__time { font-size: var(--fs-small); }
@container planner (max-width: 420px) {
.event { grid-template-columns: 1fr auto; }
.event__time { grid-column: 1 / -1; }
}
.week-columns {
  display: grid;
  grid-template-columns: repeat(7, minmax(130px, 1fr));
  gap: var(--sp-2);
  overflow-x: auto;
  padding-bottom: var(--sp-2);
}
.week-col { display: flex; flex-direction: column; gap: var(--sp-2); }
.week-columns .week-col { min-height: 50dvh; padding: var(--sp-2); border-radius: var(--r-card); background: color-mix(in srgb, var(--surface) 55%, transparent); }
.week-columns .week-col--today { background: var(--accent-soft); }
.week-col__head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-2); }
.week-columns .help-text { font-size: var(--fs-small); }
.month {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}
.month__weekday { padding: var(--sp-1); color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); text-align: center; }
.month__day {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
  min-width: 0;
  min-height: 64px;
  padding: 4px;
  border: var(--stroke) solid transparent;
  border-radius: 10px;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
}
.month__day--outside { background: transparent; color: var(--ink-soft); }
.month__day--selected { border-color: var(--accent); }
.month__number {
  align-self: flex-start;
  display: grid;
  place-items: center;
  min-width: 26px;
  height: 26px;
  border-radius: var(--r-pill);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9375rem;
}
.month__day--today .month__number { background: var(--accent); color: var(--on-accent); }
.month__bars { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.month__bar {
  overflow: hidden;
  height: 6px;
  border-radius: 3px;
  background: var(--event-color, var(--accent));
  font-size: 0;
}
.month__more { color: var(--ink-soft); font-size: 11px; font-weight: 600; }
@container planner (min-width: 860px) {
.month__day { min-height: 110px; padding: 6px; }
.month__bar {
    height: auto;
    padding: 1px 6px;
    background: color-mix(in srgb, var(--event-color, var(--accent)) 35%, var(--surface));
    color: var(--ink);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
}
.event--holiday { border-left-color: var(--holiday); }
.event--holiday .event__title { color: var(--holiday); }
.month__day--holiday .month__number { color: var(--holiday); }
.month__day--today.month__day--holiday .month__number { color: var(--on-accent); }
.month__bar--holiday { background: var(--holiday); }
@container planner (min-width: 860px) {
.month__bar--holiday { background: color-mix(in srgb, var(--holiday) 22%, var(--surface)); color: var(--holiday); }
}
.notice--holiday { color: var(--holiday); border-color: var(--holiday); font-weight: 600; }
.check-row { display: flex; align-items: center; gap: var(--sp-3); min-height: 44px; font-weight: 600; }
.check-row input { width: 22px; height: 22px; accent-color: var(--accent); }
.event { border: 0; box-shadow: 0 0 0 1px var(--border); border-left: 4px solid var(--event-color, var(--accent)); font: inherit; color: inherit; }
.event--feed { box-shadow: 0 0 0 1px var(--border); background: var(--surface); cursor: pointer; }
.event__title { font-size: var(--fs-body); }
.event__meta svg { width: 1em; height: 1em; flex: none; }
.event__calendar { color: var(--ink-soft); font-size: var(--fs-small); }
.link-btn { font: inherit; font-weight: 600; color: var(--accent); text-decoration: none; }
.month__day { font: inherit; color: inherit; box-shadow: 0 0 0 1px var(--border); }
.month__day--outside { box-shadow: none; }
.calendar-row { display: grid; grid-template-columns: auto 1fr; gap: var(--sp-2) var(--sp-3); align-items: center; padding: var(--sp-3) 0; border-top: 1px solid var(--border); }
.calendar-row:first-child { border-top: 0; }
.calendar-row input[type="checkbox"] { width: 22px; height: 22px; accent-color: var(--accent); }
.calendar-row__name { font-weight: 600; overflow-wrap: anywhere; }
.calendar-row__opts { grid-column: 2; display: flex; flex-wrap: wrap; gap: var(--sp-2) var(--sp-4); align-items: center; }
.calendar-row__opts select { width: auto; min-height: 40px; }
.calendar-row__opts .check-row { min-height: 40px; font-weight: 500; }
.detail { display: flex; flex-direction: column; gap: var(--sp-2); }
.detail__line { display: flex; gap: var(--sp-2); align-items: flex-start; color: var(--ink-soft); }
.detail__line svg { width: 20px; height: 20px; flex: none; margin-top: 2px; }
.detail__text { white-space: pre-line; overflow-wrap: anywhere; }

/* Compact toolbar: people as pills, views and a filter button in one row */
.cal-toolbar { display: flex; flex-direction: column; gap: var(--sp-2); }
.person-pills { display: flex; gap: var(--sp-2); overflow-x: auto; padding: 2px 2px 4px; scrollbar-width: none; }
.person-pills::-webkit-scrollbar { display: none; }
.person-pill {
  display: inline-flex; align-items: center; gap: var(--sp-2); flex: none;
  min-height: 40px; padding: 4px 14px 4px 4px; border-radius: 999px;
  border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink);
  font: inherit; font-size: 0.9375rem; font-weight: 600; cursor: pointer;
}
.person-pill[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft, color-mix(in srgb, var(--accent) 14%, var(--surface))); }
.person-pill__all { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--surface-2); color: var(--ink); }
.person-pill__all svg { width: 20px; height: 20px; }
.cal-toolbar__row { display: flex; align-items: center; gap: var(--sp-2); }
.cal-toolbar__row .segments { flex: 1; min-width: 0; }
.filter-btn { flex: none; position: relative; }
.filter-btn--active { border-color: var(--accent); color: var(--accent); }
.filter-btn--active::after {
  content: ""; position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--accent);
}
.cal-filters { display: flex; flex-direction: column; gap: var(--sp-1); padding: var(--sp-2) var(--sp-3); border-radius: var(--r-field); background: var(--surface-2); }
.cal-filters .check-row { min-height: 40px; font-size: 0.9375rem; }
.cal-filters .help-text { margin: 0; }
@container planner (min-width: 860px) {
  .cal-toolbar { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: var(--sp-4); }
  .cal-toolbar .cal-filters { grid-column: 1 / -1; justify-self: end; min-width: 360px; }
  .cal-toolbar__row .segments { width: 360px; flex: none; }
}
`;
