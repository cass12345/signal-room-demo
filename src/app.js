import { categories, hotspots, signals } from "./data.js";

const state = {
  date: "2026-06-11",
  category: "全部"
};

function signalCard(item, index) {
  const leadClass = index === 0 ? " signal-lead" : "";
  return `
    <article class="signal-card${leadClass}">
      <div>
        <div class="signal-meta">
          <span>${item.category}</span>
          <span>${item.impact} / ${item.date}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="why">为什么重要：${item.why}</div>
      </div>
      <div class="signal-footer">
        <span>${item.source}</span>
        <a href="${item.url}" target="_blank" rel="noreferrer" data-source-link data-signal-id="${item.id}" data-signal-title="${item.title}" data-signal-category="${item.category}">查看来源</a>
      </div>
    </article>
  `;
}

function renderDaily() {
  const items = signals.filter((item) => {
    const byDate = item.date === state.date;
    const byCategory = state.category === "全部" || item.category === state.category;
    return byDate && byCategory;
  });

  const grid = document.querySelector("[data-daily-grid]");
  grid.innerHTML = items.length
    ? items.map(signalCard).join("")
    : `
      <article class="signal-card empty-state">
        <h3>当前筛选下暂无已发布情报</h3>
        <p>真实系统中，这里会根据日期、分类和发布状态自动刷新。</p>
      </article>
    `;
  bindTrackingPreview();
}

function renderWeekly() {
  const weeklyItems = signals.filter((item) => item.impact !== "低影响").slice(0, 4);
  document.querySelector("[data-weekly-list]").innerHTML = weeklyItems
    .map(
      (item) => `
        <li>
          <strong>${item.category}</strong>
          <span>${item.title}</span>
          <small>来源：${item.source}。Demo data。</small>
        </li>
      `
    )
    .join("");
}

function renderHotspots() {
  const list = document.querySelector("[data-hotspot-list]");
  const total = hotspots.reduce((sum, item) => sum + item.clickCount, 0);
  document.querySelector("[data-hotspot-total]").textContent = total;

  list.innerHTML = hotspots.length
    ? hotspots
        .map(
          (item, index) => `
            <li>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>${item.title}</strong>
                <small>${item.category} / ${item.source}</small>
              </div>
              <b>${item.clickCount}</b>
            </li>
          `
        )
        .join("")
    : `<li><div><strong>暂无点击数据</strong><small>接入统计工具后会自动更新。</small></div><b>0</b></li>`;
}

function bindTrackingPreview() {
  document.querySelectorAll("[data-source-link]").forEach((link) => {
    link.addEventListener("click", () => {
      window.dispatchEvent(
        new CustomEvent("signal-source-click", {
          detail: {
            id: link.dataset.signalId,
            title: link.dataset.signalTitle,
            category: link.dataset.signalCategory
          }
        })
      );
    });
  });
}

function bindControls() {
  document.querySelector("[data-date-select]").addEventListener("change", (event) => {
    state.date = event.target.value;
    renderDaily();
  });

  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      document.querySelectorAll("[data-category]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      renderDaily();
    });
  });
}

function renderApp() {
  document.querySelector("#app").innerHTML = `
    <header class="site-nav">
      <a class="brand" href="#top" aria-label="Signal Room home">
        <span>S</span>
        <strong>Signal Room</strong>
      </a>
      <nav aria-label="页面导航">
        <a href="#daily">日报</a>
        <a href="#weekly">周报</a>
        <a href="#attention">关注热度</a>
        <a href="#monthly">月报观察池</a>
        <a href="#sources">信息源</a>
      </nav>
      <a class="nav-action" href="#daily">Published view</a>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-content">
          <div class="hero-meta">
            <span>2026.06.11</span>
            <span>Verified sources</span>
          </div>
          <h1>Daily<br />Intelligence</h1>
          <p>自动收集外部信号，发布已确认情报，支撑周会和月报判断。</p>
          <div class="hero-actions">
            <a class="button" href="#daily">查看日报</a>
            <a class="button button-ghost" href="#weekly">周报速览</a>
          </div>
          <div class="ledger" aria-label="Demo metrics">
            <div>
              <b>128</b>
              <span>AI 自动采集信息</span>
            </div>
            <div class="accent">
              <b>18</b>
              <span>已确认发布</span>
            </div>
            <div>
              <b>3</b>
              <span>周会候选议题</span>
            </div>
          </div>
        </div>
      </section>

      <div class="ticker" aria-hidden="true">
        <div>
          <span>Policy radar</span>
          <span>Macro pulse</span>
          <span>Competitor moves</span>
          <span>Technology signals</span>
          <span>Weekly insight</span>
          <span>Monthly themes</span>
          <span>Policy radar</span>
          <span>Macro pulse</span>
          <span>Competitor moves</span>
          <span>Technology signals</span>
          <span>Weekly insight</span>
          <span>Monthly themes</span>
        </div>
      </div>

      <section class="cover-section">
        <article class="cover-story">
          <h2>公开站点只展示已确认情报</h2>
          <p>分享链接里只出现可阅读、可追溯、可讨论的日报和周报内容。每条信息都能回到原始来源。</p>
        </article>
        <aside class="cover-aside">
          <article>
            <b>Daily captures signals</b>
            <span>每天更新，解决不要错过重要变化。</span>
          </article>
          <article>
            <b>Weekly frames judgment</b>
            <span>每周筛选信号，变成例会议题。</span>
          </article>
        </aside>
      </section>

      <section id="daily" class="daily-section">
        <div class="section-copy">
          <h2>日报精选</h2>
          <p>以下均为演示数据。真实版本中，每条信息都保留来源、日期、验证状态和原文链接。</p>
        </div>
        <div class="controls">
          <select data-date-select aria-label="选择日期">
            <option value="2026-06-11">2026.06.11</option>
            <option value="2026-06-10">2026.06.10</option>
            <option value="2026-06-09">2026.06.09</option>
          </select>
          ${categories
            .map(
              (category) => `
                <button class="${category === "全部" ? "is-active" : ""}" data-category="${category}">
                  ${category}
                </button>
              `
            )
            .join("")}
        </div>
        <div class="signal-grid" data-daily-grid></div>
      </section>

      <section id="attention" class="attention-section">
        <article class="attention-copy">
          <span>Click intelligence</span>
          <h2>大家最关注哪条信息</h2>
          <p>这里先用演示点击数据展示形态。真实版本中，点击来源链接时会记录信息 ID、标题、分类和时间。</p>
        </article>
        <article class="attention-panel">
          <div>
            <span>今日来源点击</span>
            <b data-hotspot-total>0</b>
          </div>
          <ol data-hotspot-list></ol>
        </article>
      </section>

      <section id="weekly" class="story-grid">
        <article class="story story-accent">
          <h2>周报不是日报合集</h2>
          <p>它回答一个问题：哪些信号值得被拿到例会上讨论，并继续进入月报观察。</p>
        </article>
        <article class="story">
          <h2>本周候选信号</h2>
          <ul data-weekly-list></ul>
        </article>
      </section>

      <section id="monthly" class="monthly-section">
        <div class="section-copy">
          <h2>月报观察池</h2>
        </div>
        <div class="monthly-grid">
          <article>
            <h3>政策监管趋势</h3>
            <ul>
              <li>连续出现的监管信号是否形成长期约束？</li>
              <li>是否需要映射到产品、合规或运营流程？</li>
            </ul>
          </article>
          <article>
            <h3>竞品与技术方向</h3>
            <ul>
              <li>竞品动作是否呈现产品策略变化？</li>
              <li>技术更新是否从单点能力走向工作流整合？</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="sources" class="sources-section">
        <article>
          <b>Source traceability first</b>
          <span>每条发布内容都要能回到原始来源。</span>
        </article>
        <article>
          <b>Source policy</b>
          <span>优先官方政策、公司官网、产品文档、可信媒体、研究机构和披露文件。用户反馈只作为声音线索。</span>
        </article>
      </section>
    </main>

    <footer>
      <span>Signal Room Demo. 演示数据，非真实情报。</span>
      <span>Daily captures. Weekly discusses. Monthly judges.</span>
    </footer>
  `;

  bindControls();
  renderDaily();
  renderWeekly();
  renderHotspots();
}

renderApp();
