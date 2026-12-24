/* Preview without Home Assistant: one HTML file with the panel and a fake backend. */
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
mkdirSync(here("dist"), { recursive: true });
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
  `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Familienplaner – Vorschau</title><style>html,body{margin:0;min-height:100%;font-family:Roboto,system-ui,sans-serif}:root{--primary-background-color:#fafafa;--card-background-color:#fff;--secondary-background-color:#e5e5e5;--primary-text-color:#212121;--secondary-text-color:#727272;--divider-color:rgba(0,0,0,.12);--primary-color:#03a9f4;--disabled-text-color:#bdbdbd;--error-color:#db4437}:root.dark{--primary-background-color:#111111;--card-background-color:#1c1c1c;--secondary-background-color:#282828;--primary-text-color:#e1e1e1;--secondary-text-color:#9b9b9b;--divider-color:rgba(225,225,225,.12)}</style><script>if(location.search.includes("dark"))document.documentElement.classList.add("dark")</script></head><body><script type="module" src="./preview.js"></script></body></html>`
);
console.log("preview/dist/index.html");
