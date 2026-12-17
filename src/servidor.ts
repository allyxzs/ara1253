// Local server, 127.0.0.1 only.
import { createServer } from "node:http";
import { DEMO, automate } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 12530;
export function health(): object { return { ok: true, agente: "ara1253", porta: PORT }; }
export function handler(req: any, res: any): void {
  const send = (code: number, body: any, type = "application/json"): void => {
    const raw = typeof body === "string" ? body : JSON.stringify(body);
    res.writeHead(code, { "Content-Type": type + "; charset=utf-8" }); res.end(raw);
  };
  if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html");
  if (req.method === "GET" && req.url === "/api/health") return send(200, health());
  if (req.method === "GET" && req.url === "/api/demo") return send(200, automate(DEMO));
  if (req.method === "POST" && req.url === "/api/automate") {
    let body = ""; req.on("data", (c: any) => { body += c; });
    req.on("end", () => { try { send(200, automate(JSON.parse(body || "{}"))); }
      catch (e: any) { send(400, { error: String(e.message ?? e) }); } });
    return;
  }
  send(404, { error: "not found" });
}
export function serve(): void {
  createServer(handler).listen(PORT, "127.0.0.1", () =>
    console.log(`ARA 1253 Pricing Assistant at http://127.0.0.1:${PORT}`));
}
