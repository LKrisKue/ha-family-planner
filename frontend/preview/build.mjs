/* Preview without Home Assistant: one HTML file with the panel and a fake backend. */
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
mkdirSync(here("dist"), { recursive: true });
cpSync(here("../../custom_components/family_planner/frontend/fonts"), here("dist/fonts"), { recursive: true });
await esbuild.build({
  entryPoints: [here("main.ts")],
  outfile: here("dist/preview.js"),
  bundle: true,
  format: "esm",
  define: { __VERSION__: '"preview"' },
  logLevel: "warning",
});
writeFileSync(
  here("dist/index.html"),
  `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Familienplaner – Vorschau</title><style>html,body{margin:0;min-height:100%}</style></head><body><script type="module" src="./preview.js"></script></body></html>`
);
console.log("preview/dist/index.html");
