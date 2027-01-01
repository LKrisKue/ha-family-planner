import { css } from "lit";

/** Aufgaben, Belohnungen und Kita-Boxen */
export const choresStyles = css`
.chore {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-height: 68px;
  padding: var(--sp-2) var(--sp-3);
}
.chore + .chore { border-top: 1.5px solid var(--surface-2); }
.chore__emoji { flex: none; font-size: 30px; line-height: 1; }
.chore__body { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.chore__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.chore__note { color: var(--ink-soft); font-size: 0.9375rem; font-weight: 600; }
.chore__stars { flex: none; font-size: 15px; letter-spacing: -2px; }
.chore__who { flex: none; display: grid; place-items: center; width: 32px; font-size: 24px; color: var(--ink-soft); }
.chore__people { display: flex; align-items: center; font-size: 24px; color: var(--ink-soft); }
.chore__people fp-avatar + fp-avatar { margin-left: -8px; }
.chore--overdue .chore__note { color: var(--danger); }
.chore--done .chore__title { text-decoration: line-through 2px; color: var(--ink-soft); }
.chore--done .chore__emoji { opacity: 0.5; }
.chore--done .chore__stars { animation: stars-pop 520ms cubic-bezier(0.2, 0.9, 0.3, 1.4); }
@keyframes stars-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.6) rotate(-8deg); }
  100% { transform: scale(1); }
}
.chore__edit {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.chore__edit:disabled { cursor: default; opacity: 1; }
.star-count { font-family: var(--font-text); font-weight: 600; font-size: var(--fs-small); color: var(--ink); }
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
.weekday-row { display: grid; grid-template-columns: repeat(7, 1fr); gap: var(--sp-1); }
.weekday {
  min-height: 48px;
  padding: 0;
  border: var(--stroke) solid transparent;
  border-radius: var(--r-field);
  background: var(--surface-2);
  font-weight: 600;
  cursor: pointer;
}
.weekday[aria-pressed='true'] {
  background: var(--accent);
  color: var(--on-accent);
  border-color: var(--border);
  box-shadow: var(--shadow-sm);
}
.stars-field { display: flex; align-items: center; gap: var(--sp-4); }
.stars-field__preview { font-size: 22px; letter-spacing: -2px; }
.board { display: flex; flex-direction: column; gap: var(--sp-4); }
.board__nav { display: flex; align-items: center; gap: var(--sp-3); }
.board__date { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-title); min-width: 14ch; text-align: center; }
.board__columns {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(200px, 1fr);
  gap: var(--sp-4);
  align-items: start;
  overflow-x: auto;
  padding-bottom: var(--sp-3);
}
.board-col {
  --member: var(--surface-2);
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  min-height: 60dvh;
  padding: var(--sp-3);
  border-radius: var(--r-card);
  background: color-mix(in srgb, var(--member) 28%, var(--bg));
}
.board-col--anyone { background: var(--surface-2); }
.board-col__head {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-2);
  border-radius: var(--r-field);
  background: var(--member); 
}
.board-col--anyone .board-col__head { background: var(--surface); }
.board-col__who { flex: 1; display: flex; flex-direction: column; min-width: 0; line-height: 1.2; }
.board-col__who strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); color: var(--on-color); }
.board-col--anyone .board-col__who strong { color: var(--ink); }
.board-col__who span { font-weight: 600; font-size: var(--fs-small); color: var(--on-color); }
.board-col__anyone {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  font-size: 28px;
}
.board-col__group { display: flex; flex-direction: column; gap: var(--sp-2); }
.board-col__time { display: flex; align-items: center; gap: var(--sp-1); font-size: var(--fs-body); color: var(--ink-soft); }
.board-col__list { display: flex; flex-direction: column; gap: var(--sp-2); margin: 0; padding: 0; list-style: none; }
.board-col__empty { color: var(--ink-soft); font-weight: 600; text-align: center; padding: var(--sp-5) 0; }
.board-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  min-height: 64px;
  padding: var(--sp-2) var(--sp-3);
  border: var(--stroke) solid transparent;
  border-radius: var(--r-field);
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  transition: background-color 150ms ease-out, transform 80ms ease-out;
  box-shadow: var(--shadow-sm);
}
.board-card:active { transform: scale(0.98); }
.board-card__emoji { flex: none; font-size: 30px; line-height: 1; }
.board-card__body { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.board-card__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; overflow-wrap: break-word; hyphens: auto; }
.board-card__meta { display: flex; align-items: center; gap: var(--sp-2); font-size: 12px; letter-spacing: -1px; }
.board-card__check {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid var(--border-strong);
  background: var(--surface);
  color: transparent;
  font-size: 18px;
}
.board-card--overdue { border-color: var(--danger); }
.board-card--done { background: var(--member); }
.board-col--anyone .board-card--done { background: var(--accent); }
.board-card--done .board-card__title { color: var(--on-color); text-decoration: line-through 2px; }
.board-card--done .board-card__check { background: #fff; color: var(--on-color); border-color: var(--on-color); }
.board-card--done .board-card__meta { color: var(--on-color); }
.board-card--done .board-card__check svg { animation: check-pop 220ms cubic-bezier(0.2, 0.9, 0.3, 1.4); }
.star-burst {
  position: absolute;
  left: 50%;
  top: 0;
  z-index: 3;
  padding: 2px 10px;
  border-radius: var(--r-pill);
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--fs-large);
  white-space: nowrap;
  pointer-events: none;
  animation: star-burst 1s ease-out forwards;
}
@keyframes star-burst {
  0% { transform: translate(-50%, 0) scale(0.6); opacity: 0; }
  20% { transform: translate(-50%, -28px) scale(1.1); opacity: 1; }
  70% { transform: translate(-50%, -44px) scale(1); opacity: 1; }
  100% { transform: translate(-50%, -60px) scale(1); opacity: 0; }
}
.board-card .star-burst { left: auto; right: 0; transform: none; animation-name: star-burst-card; }
@keyframes star-burst-card {
  0% { transform: translateY(0) scale(0.6); opacity: 0; }
  20% { transform: translateY(-30px) scale(1.1); opacity: 1; }
  70% { transform: translateY(-46px); opacity: 1; }
  100% { transform: translateY(-62px); opacity: 0; }
}
.reward-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--sp-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.reward {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  border: var(--stroke) solid transparent;
  box-shadow: var(--shadow-sm);
}
.reward--ready { border-color: var(--accent); box-shadow: var(--shadow-md); }
.reward__main {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.reward__main:disabled { cursor: default; opacity: 1; }
.reward__emoji {
  display: grid;
  place-items: center;
  flex: none;
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: color-mix(in srgb, var(--member) 45%, var(--surface));
  font-size: 38px;
}
.reward__body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.reward__title { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-large); line-height: 1.2; }
.reward__who { display: inline-flex; align-items: center; gap: var(--sp-1); color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.reward__progress { display: flex; flex-direction: column; gap: var(--sp-1); }
.reward__count { display: flex; justify-content: space-between; gap: var(--sp-2); font-size: var(--fs-small); }
.reward__count strong { font-family: var(--font-display); font-weight: 600; font-size: var(--fs-body); }
.reward__count span { color: var(--ink-soft); font-weight: 600; }
.progress {
  height: 14px;
  border-radius: var(--r-pill);
  background: var(--surface-2);
  box-shadow: inset 0 0 0 1px var(--border);
  overflow: hidden;
}
.progress__fill {
  display: block;
  height: 100%;
  background: var(--member);
  transition: width 600ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
}
.reward--ready .progress__fill { background: var(--accent); }
.everyone-icon--small { width: 52px; height: 52px; font-size: 26px; }
.boxes-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--sp-3); }
.boxes-head .count-chip { margin: 0; }
.boxes-head__week { display: flex; align-items: center; gap: var(--sp-2); flex-wrap: wrap; }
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
.box-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--sp-4); align-items: start; }
.box-card {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.box-card__title { font-size: var(--fs-large); }
.box-group { display: flex; flex-direction: column; gap: var(--sp-2); padding-top: var(--sp-3); border-top: 1px solid var(--border); }
.box-card__title + .box-group { padding-top: 0; border-top: 0; }
.box-group__who { display: flex; align-items: center; gap: var(--sp-1); color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); }
.box-group__who fp-avatar + fp-avatar { margin-left: -8px; }
.box-group__who span:last-child { margin-left: var(--sp-1); }
.box-group__edit { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
.box-group__edit .link-btn { font-size: var(--fs-small); color: var(--ink-soft); }
.box-items { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0 0 0 1.1em; }
.box-items li { font-size: var(--fs-body); line-height: 1.45; }
.box-items li::marker { color: var(--accent); }
.new-chip {
  margin-left: var(--sp-2);
  padding: 1px 8px;
  border-radius: var(--r-pill);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: var(--fs-small);
  font-weight: 600;
  vertical-align: 1px;
}
.notice--holiday { color: var(--holiday); border-color: var(--holiday); font-weight: 600; }
.rules { padding: var(--sp-3) var(--sp-4); border-radius: var(--r-card); background: var(--surface); box-shadow: var(--shadow-sm); }
.rules summary { min-height: 40px; display: flex; align-items: center; font-family: var(--font-display); font-weight: 600; cursor: pointer; }
.rules__text { display: flex; flex-direction: column; gap: var(--sp-1); max-width: 75ch; margin-top: var(--sp-3); color: var(--ink-soft); font-size: 0.9375rem; }
.rules__heading { margin-top: var(--sp-3); color: var(--ink); font-family: var(--font-display); font-size: var(--fs-body); }
.file-pick {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
  min-height: 72px;
  border: var(--stroke) dashed var(--border-strong);
  border-radius: var(--r-card);
  background: var(--surface);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 22px;
  cursor: pointer;
}
.file-pick span { font-size: var(--fs-body); }
.file-pick input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.file-pick:focus-within { outline: 3px solid var(--accent-soft); border-color: var(--accent); }
.plain-list { display: flex; flex-direction: column; gap: var(--sp-1); margin: 0; padding: 0 0 0 1.1em; }
.map-row { display: grid; grid-template-columns: 6rem 1fr; align-items: center; gap: var(--sp-3); font-weight: 600; }
.mini-boxes { display: flex; flex-direction: column; gap: var(--sp-3); margin: 0; padding: 0; list-style: none; }
.mini-boxes li { display: flex; flex-direction: column; gap: var(--sp-1); }
.mini-boxes strong { font-family: var(--font-display); }
.mini-boxes__row { display: flex; align-items: flex-start; gap: var(--sp-2); color: var(--ink-soft); font-size: 0.9375rem; }
.mini-boxes__who { display: flex; flex: none; }
.mini-boxes__who fp-avatar + fp-avatar { margin-left: -8px; }
.rules__topic { color: var(--ink); }
.everyone-icon svg { width: 40px; height: 40px; }
.everyone-icon--small svg, .board-col__anyone svg { width: 26px; height: 26px; }
.chore__who svg, .chore__people svg { width: 24px; height: 24px; }
.board-card__check svg { width: 18px; height: 18px; }
.chore .check { flex: none; }
.chore-list { margin: 0; padding: 0; list-style: none; border-radius: var(--r-card); background: var(--surface); box-shadow: var(--shadow-sm); }
.family-row { display: flex; gap: var(--sp-3); overflow-x: auto; padding: var(--sp-2) var(--sp-1) var(--sp-3); }
.family-row__btn {
  display: flex; flex-direction: column; align-items: center; gap: var(--sp-1);
  min-width: 84px; padding: 0; border: 0; background: none; color: var(--ink);
  font: inherit; font-weight: 600; cursor: pointer;
}
.family-row__btn > span:not(.everyone-icon) { max-width: 10ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.week-day + .week-day { margin-top: var(--sp-2); }
.boxes-week { display: inline-flex; align-items: center; gap: var(--sp-2); color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.boxes-week select { min-height: 36px; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
.box-card__title { margin: 0; font-family: var(--font-display); font-weight: 600; }
.box-group__edit button { padding: 0; border: 0; background: none; font: inherit; font-size: var(--fs-small); font-weight: 600; color: var(--accent); cursor: pointer; }
.import-summary { display: flex; flex-direction: column; gap: var(--sp-2); padding: var(--sp-3) var(--sp-4); border-radius: var(--r-field); background: var(--surface-2); }
.import-summary h3 { margin: 0; font-size: var(--fs-body); }
.map-row select { min-height: 44px; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
.map-row__kid { overflow: hidden; text-overflow: ellipsis; }
.cell-editor { min-height: 9rem; resize: vertical; font: inherit; line-height: 1.5; }
@media (prefers-reduced-motion: reduce) {
  .star-burst, .chore--done .chore__stars { animation: none; }
  .star-burst { display: none; }
}
.segments--wrap { flex-wrap: wrap; border-radius: var(--r-field); }
.segments--wrap .segment { flex: 1 1 auto; }
.segments--wrap .segment span { padding: 0 var(--sp-2); white-space: nowrap; }
.file-pick svg { width: 28px; height: 28px; flex: none; }

/* Drag and drop on the board */
.board-card { touch-action: manipulation; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
.board-card--dragging { opacity: 0.35; }
.board-col--drop { outline: 3px dashed var(--accent); outline-offset: -3px; background: color-mix(in srgb, var(--accent) 8%, var(--surface)); }
.drag-ghost {
  position: fixed; z-index: 10; transform: translate(-50%, -120%); pointer-events: none;
  display: flex; align-items: center; gap: var(--sp-2); padding: 8px 14px; border-radius: 999px;
  background: var(--ink); color: var(--surface); font-weight: 600; box-shadow: 0 8px 24px rgb(0 0 0 / 0.25); white-space: nowrap;
}
.board__hint { margin-left: auto; }
.reminder-group { display: flex; flex-direction: column; gap: var(--sp-1); }
.reminder-group__title { font-size: var(--fs-body); color: var(--ink-soft); }
.reminder-group__title--overdue { color: var(--danger); }
.reminder-list { list-style: none; margin: 0; padding: 0 var(--sp-3); border-radius: var(--r-card); background: var(--surface); box-shadow: var(--shadow-sm); }
.reminder { display: flex; align-items: center; gap: var(--sp-3); min-height: 56px; }
.reminder + .reminder { border-top: 1px solid var(--border); }
.reminder__box {
  display: grid; place-items: center; flex: none; width: 28px; height: 28px; padding: 0; border-radius: 8px;
  border: 2px solid var(--border-strong); background: none; color: transparent; cursor: pointer;
}
.reminder__box svg { width: 16px; height: 16px; }
.reminder__box:hover, .reminder__box:focus-visible { color: var(--accent); border-color: var(--accent); }
.reminder__main {
  flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: var(--sp-2) 0;
  border: 0; background: none; color: var(--ink); font: inherit; text-align: left; cursor: pointer;
}
.reminder__title { font-weight: 600; overflow-wrap: anywhere; }
.reminder__meta { display: flex; flex-wrap: wrap; gap: 0 var(--sp-2); color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.reminder__due--overdue { color: var(--danger); }
`;
