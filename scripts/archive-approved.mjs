import { mkdir, readFile, writeFile } from "node:fs/promises";
import { parseCsv, toCsv } from "./csv.mjs";

const date = process.argv[2];

if (!date) {
  console.error("Usage: node scripts/archive-approved.mjs YYYY-MM-DD");
  process.exit(1);
}

const csv = await readFile("database/intelligence_items.csv", "utf8");
const rows = parseCsv(csv).filter(
  (row) => row.publish_status === "published" && row.notes.includes("人工审核通过")
);

const headers = [
  "id",
  "date",
  "category",
  "impact",
  "title",
  "summary",
  "why",
  "source",
  "url",
  "verification_status",
  "weekly_candidate",
  "monthly_observation",
  "notes"
];

await mkdir("database/approved", { recursive: true });
await writeFile("database/approved/approved_items.csv", toCsv(rows, headers), "utf8");

const dailyCount = rows.filter((row) => row.date === date).length;
console.log(`Archived ${rows.length} approved items to database/approved/approved_items.csv`);
console.log(`${dailyCount} approved items belong to ${date}`);
