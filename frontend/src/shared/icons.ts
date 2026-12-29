import { svg, type SVGTemplateResult } from "lit";
export {
  mdiAccountGroup,
  mdiAccountSwitch,
  mdiBellOutline,
  mdiCog,
  mdiBroom,
  mdiCalendarCheck,
  mdiCalendarMonth,
  mdiCart,
  mdiCheck,
  mdiChevronLeft,
  mdiChevronRight,
  mdiClose,
  mdiContentCopy,
  mdiDelete,
  mdiFileExcel,
  mdiFilterVariant,
  mdiFoodApple,
  mdiHeart,
  mdiHeartOutline,
  mdiHome,
  mdiLink,
  mdiMapMarker,
  mdiMinus,
  mdiOpenInNew,
  mdiPencil,
  mdiPlus,
  mdiShareVariant,
  mdiSync,
  mdiSilverwareForkKnife,
  mdiTagRemove,
  mdiTimerOutline,
} from "@mdi/js";

/** Material Design icon as inline SVG – works inside and outside Home Assistant. */
export const icon = (path: string): SVGTemplateResult =>
  svg`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d=${path}></path></svg>`;
