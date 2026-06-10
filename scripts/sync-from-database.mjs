import { readFile, writeFile } from "node:fs/promises";
import { parseCsv } from "./csv.mjs";

const csv = await readFile("database/intelligence_items.csv", "utf8");
const rows = parseCsv(csv).filter((row) => row.publish_status === "published");

const signals = rows.map((row) => ({
  title: row.title,
  category: row.category,
  impact: row.impact,
  date: row.date,
  summary: row.summary,
  why: row.why,
  source: row.source,
  url: row.url
}));

const categories = ["全部", ...Array.from(new Set(rows.map((row) => row.category)))];

const output = `export const signals = ${JSON.stringify(signals, null, 2)};\n\nexport const categories = ${JSON.stringify(categories, null, 2)};\n`;

await writeFile("src/data.js", output, "utf8");
console.log(`Synced ${signals.length} published items to src/data.js`);
