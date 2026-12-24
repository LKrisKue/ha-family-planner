import "../src/panel/index.ts";
import { fakeHass } from "./fake-hass.ts";

const panel = document.createElement("family-planner-panel") as HTMLElement & Record<string, unknown>;
panel.hass = fakeHass;
panel.narrow = innerWidth < 870;
document.body.append(panel);
