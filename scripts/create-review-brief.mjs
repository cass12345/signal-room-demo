import { mkdir, readFile, writeFile } from "node:fs/promises";
import { parseCsv } from "./csv.mjs";

const csv = await readFile("database/intelligence_items.csv", "utf8");
const rows = parseCsv(csv).filter((row) => row.publish_status === "review");

const cards = rows.length
  ? rows.map((row) => `
      <article>
        <p class="meta">${row.date} / ${row.category} / ${row.impact} / ${row.verification_status}</p>
        <h2>${row.title}</h2>
        <p>${row.summary}</p>
        <p><strong>为什么重要：</strong>${row.why}</p>
        <p><strong>来源：</strong><a href="${row.url}" target="_blank" rel="noreferrer">${row.source}</a></p>
        <p><strong>建议：</strong>如不保留，请把 ID 发给 Codex：<code>${row.id}</code></p>
      </article>
    `).join("")
  : `<section class="empty"><h2>暂无待筛选信息</h2><p>当数据库里有 publish_status=review 的行时，会出现在这里。</p></section>`;

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Signal Room Review Queue</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; background: #f4efe4; color: #111; }
    main { width: min(960px, calc(100% - 32px)); margin: 0 auto; padding: 48px 0; }
    h1 { font-size: clamp(40px, 8vw, 88px); line-height: .88; margin: 0 0 24px; text-transform: uppercase; }
    article, .empty { border-top: 1px solid #111; padding: 24px 0; }
    h2 { font-size: 28px; line-height: 1.05; margin: 0 0 12px; }
    p { line-height: 1.55; }
    a { color: #111; }
    code { background: #111; color: #f4efe4; padding: 2px 6px; border-radius: 4px; }
    .meta { text-transform: uppercase; font-size: 12px; letter-spacing: .08em; opacity: .62; }
  </style>
</head>
<body>
  <main>
    <h1>Review Queue</h1>
    <p>本文件用于本地人工筛选，不建议发布到 GitHub Pages。告诉 Codex 不想保留的 ID，Codex 会把对应行移到 rejected_items.csv。</p>
    ${cards}
  </main>
</body>
</html>`;

await mkdir("review", { recursive: true });
await writeFile("review/review-queue.html", html, "utf8");
console.log(`Created review/review-queue.html with ${rows.length} review items`);
