import { readFile, writeFile } from "node:fs/promises";
import { parseCsv } from "./csv.mjs";

const csv = await readFile("database/intelligence_items.csv", "utf8");
const rows = parseCsv(csv).filter((row) => row.publish_status === "published");
let clickRows = [];

try {
  clickRows = parseCsv(await readFile("database/click_metrics.csv", "utf8"));
} catch {
  clickRows = [];
}

const clickCounts = new Map(clickRows.map((row) => [row.id, Number(row.clicks || 0)]));

const signals = rows.map((row) => ({
  id: row.id,
  title: row.title,
  category: row.category,
  impact: row.impact,
  date: row.date,
  summary: row.summary,
  why: row.why,
  source: row.source,
  url: row.url,
  clickCount: clickCounts.get(row.id) || 0
}));

const categories = ["全部", ...Array.from(new Set(rows.map((row) => row.category)))];
const hotspots = signals
  .filter((item) => item.clickCount > 0)
  .sort((a, b) => b.clickCount - a.clickCount)
  .slice(0, 5);

const output = `export const signals = ${JSON.stringify(signals, null, 2)};\n\nexport const categories = ${JSON.stringify(categories, null, 2)};\n\nexport const hotspots = ${JSON.stringify(hotspots, null, 2)};\n`;

await writeFile("src/data.js", output, "utf8");
console.log(`Synced ${signals.length} published items to src/data.js`);
