// CLI: demo | automate FILE | grafico | serve | --version
import { readFileSync } from "node:fs";
import { DEMO, automate, graficoSvg } from "./core.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
const li = args.indexOf("--lang");
if (li >= 0) { const lang = args[li + 1];
  if (!["en", "pt", "es"].includes(lang)) { console.error("invalid --lang (en|pt|es)"); process.exit(2); }
  args.splice(li, 2); }
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version") console.log("ara1253 1.0.0");
  else if (cmd === "demo") console.log(JSON.stringify(automate(DEMO), null, 2));
  else if (cmd === "automate") console.log(JSON.stringify(automate(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
  else if (cmd === "grafico") process.stdout.write(graficoSvg());
  else if (cmd === "serve") serve();
  else { console.error("usage: demo | automate FILE | grafico | serve | --version"); process.exit(2); }
} catch (e: any) { console.error("error: " + (e.message ?? e)); process.exit(1); }
