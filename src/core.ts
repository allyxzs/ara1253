// ARA 1253 Pricing Assistant core: batch price adjustments.
export interface Item { name: string; cost: number; price: number }
export interface Rules { percent: number; minMarginPct: number; ending: number }
export const DEMO = {
  rules: { percent: 5, minMarginPct: 25, ending: 0.9 },
  items: [
    { name: "Shampoo", cost: 9.0, price: 14.9 },
    { name: "Soap bar", cost: 3.2, price: 4.5 },
    { name: "Towel", cost: 18.0, price: 29.9 },
    { name: "Toothpaste", cost: 6.5, price: 8.0 },
  ],
};
const r2 = (v: number): number => Math.round(v * 100) / 100;
export function roundUpToEnding(price: number, ending: number): number {
  let candidate = Math.floor(price) + ending;
  if (candidate < price - 1e-9) candidate += 1;
  return r2(candidate);
}
export function automate(data: any): any {
  if (!data || typeof data !== "object" || !Array.isArray(data.items) || data.items.length === 0)
    throw new Error("items must be a non-empty list");
  const rules: Rules = data.rules ?? { percent: 0, minMarginPct: 0, ending: 0.9 };
  const { percent, minMarginPct, ending } = rules;
  if (![percent, minMarginPct, ending].every((v) => typeof v === "number" && Number.isFinite(v)))
    throw new Error("rules percent/minMarginPct/ending must be numbers");
  if (minMarginPct < 0 || minMarginPct >= 100 || ending < 0 || ending >= 1)
    throw new Error("minMarginPct in [0,100) and ending in [0,1) required");
  const items = data.items.map((it: Item) => {
    if (!it || typeof it.name !== "string" || !(it.cost >= 0) || !(it.price > 0))
      throw new Error("each item needs name, cost >= 0, price > 0");
    const adjusted = it.price * (1 + percent / 100);
    const floor = it.cost / (1 - minMarginPct / 100);
    const newPrice = roundUpToEnding(Math.max(adjusted, floor), ending);
    return { name: it.name, cost: it.cost, oldPrice: it.price, newPrice,
      changePct: r2((newPrice / it.price - 1) * 100),
      marginPct: r2((newPrice - it.cost) / newPrice * 100),
      floored: floor > adjusted };
  });
  const tasks = items.filter((i: any) => i.newPrice !== i.oldPrice)
    .map((i: any) => `Update ${i.name}: ${i.oldPrice.toFixed(2)} -> ${i.newPrice.toFixed(2)}`);
  const summary = {
    changed: tasks.length, total: items.length,
    avgChangePct: r2(items.reduce((s: number, i: any) => s + i.changePct, 0) / items.length),
    floored: items.filter((i: any) => i.floored).length,
  };
  return { summary, items, tasks };
}
export function graficoSvg(): string {
  const rows = automate(DEMO).items;
  const peak = Math.max(...rows.map((r: any) => r.newPrice)) || 1;
  const bars = rows.map((r: any, i: number) => {
    const h = Math.round((r.newPrice / peak) * 220), x = 90 + i * 190;
    return `<rect x="${x}" y="${300 - h}" width="110" height="${h}" rx="10" fill="#a78bfa"/>` +
      `<text x="${x + 55}" y="330" text-anchor="middle" fill="#fff8ec" font-family="sans-serif" font-size="18">${r.name}</text>` +
      `<text x="${x + 55}" y="${286 - h}" text-anchor="middle" fill="#a78bfa" font-family="sans-serif" font-size="18">${r.newPrice.toFixed(2)}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 380"><rect width="900" height="380" fill="#120826"/>` +
    `<text x="40" y="48" fill="#fff8ec" font-family="sans-serif" font-size="28" font-weight="700">ARA 1253 — new prices after automation</text>${bars}</svg>\n`;
}
