/* ==========================================================================
   アプリ開発技術アトラス (App Development Engineering Atlas) — Main App Logic
   - Theme persistence (Light / Dark)
   - Mobile Drawer & Active Scroll-Spy
   - Hero Interactive Stack Explorer
   - Mobile Code Comparison Workbench
   - Filterable Comparison Matrices & Reference Architectures
   - 20-Question Interactive Mastery Quiz
   - 66-Term Searchable Engineering Glossary
   - Global Search Modal (Cmd+K / Ctrl+K)
   - Visitor Counter Initialization
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ATLAS_DATA;
  const SIMS = window.ATLAS_SIMULATORS;
  let redrawHooks = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");
    const saved = localStorage.getItem("ada_theme_v1");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    let current = saved || (prefersDark ? "dark" : "light");

    function apply(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
      if (label) label.textContent = theme === "dark" ? "ライト" : "ダーク";
      try {
        localStorage.setItem("ada_theme_v1", theme);
      } catch (_) {}
      redrawHooks.forEach((fn) => {
        try {
          fn();
        } catch (_) {}
      });
    }

    apply(current);
    if (btn) {
      btn.addEventListener("click", () => {
        current = current === "dark" ? "light" : "dark";
        apply(current);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer & Scroll Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = "#" + entry.target.id;
              navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
            }
          });
        },
        { rootMargin: "-25% 0px -65% 0px" }
      );
      sections.forEach((sec) => obs.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Hero Interactive 3-Pillar Stack Explorer
     ------------------------------------------------------------------------ */
  function initHeroExplorer() {
    const segBtns = document.querySelectorAll("[data-hero-domain]");
    const listEl = document.getElementById("hero-stack-layers");
    const detailEl = document.getElementById("hero-stack-detail");
    if (!listEl || !detailEl) return;

    let domain = "mobile";
    let selectedIndex = 0;

    function render() {
      const pack = DATA.heroStacks[domain];
      segBtns.forEach((b) => {
        const active = b.dataset.heroDomain === domain;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      listEl.innerHTML = pack.layers
        .map(
          (l, i) => `
          <button type="button" class="stack-layer-btn ${i === selectedIndex ? "is-selected" : ""}" data-layer-idx="${i}">
            <span class="stack-layer-num">${escapeHtml(l.layer)}</span>
            <span class="stack-layer-techs">${escapeHtml(l.techs)}</span>
            <span class="stack-layer-metric">${escapeHtml(l.metric)}</span>
          </button>`
        )
        .join("");

      listEl.querySelectorAll(".stack-layer-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedIndex = Number(btn.dataset.layerIdx);
          render();
        });
      });

      const active = pack.layers[selectedIndex] || pack.layers[0];
      detailEl.innerHTML = `
        <div><span class="domain-tag ${pack.domainClass}" style="margin-right:8px;">${escapeHtml(pack.label)}</span><strong>${escapeHtml(active.layer)}</strong> — ${escapeHtml(active.detail)}</div>
        <div class="hero-detail-meta">
          ${active.tags.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
        </div>
      `;
    }

    segBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        domain = btn.dataset.heroDomain;
        selectedIndex = 0;
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Mobile Code Comparison Workbench
     ------------------------------------------------------------------------ */
  function initMobileCodeTabs() {
    const tabBtns = document.querySelectorAll("[data-code-tab]");
    const fileLabel = document.getElementById("mobile-code-file");
    const codePre = document.getElementById("mobile-code-pre");
    const notesEl = document.getElementById("mobile-code-notes");
    if (!codePre || !notesEl) return;

    function render(key) {
      const sample = DATA.mobileCodeSamples[key];
      if (!sample) return;
      tabBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.codeTab === key));
      if (fileLabel) fileLabel.textContent = sample.file;
      codePre.textContent = sample.code;
      notesEl.innerHTML = `
        <h4>${escapeHtml(sample.heading)}</h4>
        <ul class="spec-list">
          ${sample.points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      `;
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => render(btn.dataset.codeTab));
    });
    render("swiftui");
  }

  /* ------------------------------------------------------------------------
     Comparison Matrix (Chapter 06)
     ------------------------------------------------------------------------ */
  function initComparisonMatrix() {
    const tabBtns = document.querySelectorAll("[data-matrix-tab]");
    const headEl = document.getElementById("matrix-thead");
    const bodyEl = document.getElementById("matrix-tbody");
    const titleEl = document.getElementById("matrix-title");
    if (!headEl || !bodyEl) return;

    function renderRating(score) {
      let dots = "";
      for (let i = 1; i <= 5; i++) {
        dots += `<span class="rating-dot ${i <= score ? "is-on" : ""}"></span>`;
      }
      return `<span class="rating-bar" aria-label="5段階中${score}">${dots}</span>`;
    }

    function render(key) {
      const table = DATA.comparisonTables[key];
      if (!table) return;
      tabBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.matrixTab === key));
      if (titleEl) titleEl.textContent = table.title;

      headEl.innerHTML = `<tr>${table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
      bodyEl.innerHTML = table.rows
        .map(
          (r) => `
          <tr>
            <td><strong>${escapeHtml(r.name)}</strong><div class="mono" style="font-size:0.72rem; color:var(--ink-muted);">${escapeHtml(r.sub)}</div></td>
            <td>${escapeHtml(r.lang)}</td>
            <td>${escapeHtml(r.render)}</td>
            <td>${renderRating(r.perf)}</td>
            <td>${escapeHtml(r.share)}</td>
            <td>${escapeHtml(r.useCase)}</td>
          </tr>`
        )
        .join("");
    }

    tabBtns.forEach((btn) => btn.addEventListener("click", () => render(btn.dataset.matrixTab)));
    render("mobile");
  }

  /* ------------------------------------------------------------------------
     Reference Architectures (Chapter 06)
     ------------------------------------------------------------------------ */
  function initReferenceArchitectures() {
    const grid = document.getElementById("ref-arch-grid");
    if (!grid) return;

    grid.innerHTML = DATA.referenceArchitectures
      .map(
        (a) => `
        <article class="arch-card">
          <div class="card-head">
            <div>
              <span class="domain-tag ${a.domain}" style="margin-bottom:8px;">${escapeHtml(a.domainLabel)}</span>
              <h3 class="card-title">${escapeHtml(a.title)}</h3>
            </div>
          </div>
          <p>${escapeHtml(a.summary)}</p>
          <div class="arch-flow" aria-label="システム構成フロー">
            ${a.flow
              .map(
                (node, idx) =>
                  `<span class="arch-node">${escapeHtml(node)}</span>${
                    idx < a.flow.length - 1 ? '<span class="arch-arrow">→</span>' : ""
                  }`
              )
              .join("")}
          </div>
          <div class="arch-meta">
            <div><strong>目標SLA / 性能：</strong><br>${escapeHtml(a.sla)}</div>
            <div><strong>実務の落とし穴：</strong><br>${escapeHtml(a.pitfall)}</div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     20-Question Interactive Mastery Quiz (Chapter 07)
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const catBtns = document.querySelectorAll("[data-quiz-cat]");
    const counterEl = document.getElementById("quiz-counter");
    const scoreEl = document.getElementById("quiz-score");
    const progressEl = document.getElementById("quiz-progress-fill");
    const bodyEl = document.getElementById("quiz-body");
    if (!bodyEl) return;

    let activeCat = "all";
    let pool = [];
    let idx = 0;
    let score = 0;
    let answered = false;

    function startQuiz(cat) {
      activeCat = cat;
      catBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.quizCat === cat));
      pool = cat === "all" ? DATA.quizQuestions.slice() : DATA.quizQuestions.filter((q) => q.category === cat);
      idx = 0;
      score = 0;
      answered = false;
      renderQuestion();
    }

    function renderQuestion() {
      const total = pool.length;
      if (counterEl) counterEl.textContent = `問題 ${Math.min(idx + 1, total)} / ${total}`;
      if (scoreEl) scoreEl.textContent = `正解 ${score} 問`;
      if (progressEl) progressEl.style.width = `${(idx / Math.max(1, total)) * 100}%`;

      if (idx >= total) {
        if (progressEl) progressEl.style.width = "100%";
        const pct = Math.round((score / Math.max(1, total)) * 100);
        const rank =
          pct >= 90
            ? "プリンシパル・アーキテクト級"
            : pct >= 75
              ? "シニア・アプリケーションエンジニア級"
              : pct >= 55
                ? "中級フルスタック開発者級"
                : "基礎固めチャレンジャー";

        bodyEl.innerHTML = `
          <div style="text-align:center; padding:18px 8px;">
            <p class="chapter-eyebrow" style="justify-content:center;">QUIZ COMPLETE</p>
            <h3 style="font-size:1.5rem; margin:0 0 8px;">スコア：${score} / ${total} 問正解（${pct}%）</h3>
            <p style="font-weight:700; color:var(--accent-primary); margin:0 0 18px;">判定ランク：${rank}</p>
            <button type="button" class="btn btn-primary" id="quiz-retry-btn">もう一度挑戦する</button>
          </div>
        `;
        const retry = document.getElementById("quiz-retry-btn");
        if (retry) retry.addEventListener("click", () => startQuiz(activeCat));
        return;
      }

      const q = pool[idx];
      const keys = ["A", "B", "C", "D"];
      answered = false;

      bodyEl.innerHTML = `
        <div style="margin-bottom:10px;">
          <span class="domain-tag ${q.category}">${escapeHtml(q.catLabel)}</span>
        </div>
        <h3 class="quiz-question">Q${idx + 1}. ${escapeHtml(q.q)}</h3>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, oi) => `
              <button type="button" class="quiz-opt-btn" data-opt-idx="${oi}">
                <span class="quiz-opt-key">${keys[oi]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>`
            )
            .join("")}
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="quiz-footer">
          <span id="quiz-hint-text" style="font-size:0.8rem; color:var(--ink-muted);">選択肢をクリックすると即座に技術解説が表示されます</span>
          <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn" disabled>
            ${idx + 1 < total ? "次の問題へ →" : "結果を見る →"}
          </button>
        </div>
      `;

      const optBtns = bodyEl.querySelectorAll(".quiz-opt-btn");
      const nextBtn = document.getElementById("quiz-next-btn");
      const fbSlot = document.getElementById("quiz-feedback-slot");
      const hintText = document.getElementById("quiz-hint-text");

      optBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.optIdx);
          const isOk = chosen === q.answer;
          if (isOk) score += 1;

          optBtns.forEach((b, bi) => {
            b.disabled = true;
            if (bi === q.answer) b.classList.add("is-correct");
            else if (bi === chosen && !isOk) b.classList.add("is-wrong");
          });

          if (scoreEl) scoreEl.textContent = `正解 ${score} 問`;
          if (hintText) hintText.textContent = "解説を確認したら次へ進んでください";
          if (fbSlot) {
            fbSlot.innerHTML = `
              <div class="quiz-feedback">
                <strong>${isOk ? "正解！" : "不正解"}</strong> — ${escapeHtml(q.explain)}
              </div>`;
          }
          if (nextBtn) nextBtn.disabled = false;
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          idx += 1;
          renderQuestion();
        });
      }
    }

    catBtns.forEach((btn) => btn.addEventListener("click", () => startQuiz(btn.dataset.quizCat)));
    startQuiz("all");
  }

  /* ------------------------------------------------------------------------
     Searchable Engineering Glossary (Chapter 07)
     ------------------------------------------------------------------------ */
  function initGlossary() {
    const input = document.getElementById("glossary-search");
    const catBar = document.getElementById("glossary-cat-bar");
    const grid = document.getElementById("glossary-grid");
    const countEl = document.getElementById("glossary-count");
    if (!grid) return;

    const cats = [
      { id: "all", label: "すべて" },
      { id: "mobile", label: "スマホ" },
      { id: "business", label: "業務用" },
      { id: "game", label: "ゲーム" },
      { id: "infra", label: "横断基盤・AI" }
    ];
    const catNameMap = { mobile: "スマホ", business: "業務用", game: "ゲーム", infra: "横断基盤" };

    let activeCat = "all";
    let query = "";

    if (catBar) {
      catBar.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="chip-btn ${c.id === "all" ? "is-active" : ""}" data-gcat="${c.id}">${c.label}</button>`
        )
        .join("");

      catBar.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.gcat;
          catBar.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          render();
        });
      });
    }

    if (input) {
      input.addEventListener("input", () => {
        query = input.value.trim().toLowerCase();
        render();
      });
    }

    function render() {
      const list = DATA.glossaryTerms.filter((g) => {
        if (activeCat !== "all" && g.cat !== activeCat) return false;
        if (!query) return true;
        return (
          g.term.toLowerCase().includes(query) ||
          g.en.toLowerCase().includes(query) ||
          g.def.toLowerCase().includes(query)
        );
      });

      if (countEl) countEl.textContent = `${list.length} / ${DATA.glossaryTerms.length} 語`;

      if (list.length === 0) {
        grid.innerHTML = `<div class="search-empty" style="grid-column:1/-1;">該当する用語が見つかりませんでした。</div>`;
        return;
      }

      grid.innerHTML = list
        .map(
          (g) => `
          <article class="glossary-card">
            <h3 class="glossary-term">${escapeHtml(g.term)}</h3>
            <div class="glossary-en">${escapeHtml(g.en)}</div>
            <p class="glossary-def">${escapeHtml(g.def)}</p>
            <div class="glossary-foot">
              <span class="domain-tag ${g.cat}">${catNameMap[g.cat] || g.cat}</span>
              <a class="glossary-jump" href="${g.jump}">該当章へ →</a>
            </div>
          </article>`
        )
        .join("");
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Global Search Modal (Cmd+K / Ctrl+K)
     ------------------------------------------------------------------------ */
  function initGlobalSearch() {
    const openBtn = document.getElementById("search-open-btn");
    const backdrop = document.getElementById("search-backdrop");
    const closeBtn = document.getElementById("search-close-btn");
    const input = document.getElementById("global-search-input");
    const resultsEl = document.getElementById("global-search-results");
    if (!backdrop || !input || !resultsEl) return;

    const allItems = [
      ...DATA.searchIndex,
      ...DATA.glossaryTerms.map((g) => ({
        title: `${g.term} (${g.en})`,
        desc: g.def,
        href: g.jump,
        tag: "用語辞書"
      }))
    ];

    function open() {
      backdrop.hidden = false;
      input.value = "";
      render("");
      window.setTimeout(() => input.focus(), 10);
    }

    function close() {
      backdrop.hidden = true;
    }

    function render(q) {
      const needle = q.trim().toLowerCase();
      const matched = needle
        ? allItems.filter(
            (item) =>
              item.title.toLowerCase().includes(needle) ||
              item.desc.toLowerCase().includes(needle) ||
              item.tag.toLowerCase().includes(needle)
          )
        : DATA.searchIndex;

      if (!matched.length) {
        resultsEl.innerHTML = `<div class="search-empty">「${escapeHtml(q)}」に一致する項目がありません。</div>`;
        return;
      }

      resultsEl.innerHTML = matched
        .slice(0, 14)
        .map(
          (item) => `
          <a class="search-item" href="${item.href}">
            <div>
              <div class="search-item-title">${escapeHtml(item.title)}</div>
              <div class="search-item-desc">${escapeHtml(item.desc)}</div>
            </div>
            <span class="tech-pill">${escapeHtml(item.tag)}</span>
          </a>`
        )
        .join("");

      resultsEl.querySelectorAll(".search-item").forEach((a) => a.addEventListener("click", close));
    }

    if (openBtn) openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    input.addEventListener("input", () => render(input.value));

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.hidden) open();
        else close();
      } else if (e.key === "Escape" && !backdrop.hidden) {
        close();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initHeroExplorer();
    initMobileCodeTabs();
    initComparisonMatrix();
    initReferenceArchitectures();
    initQuiz();
    initGlossary();
    initGlobalSearch();

    const advisor = SIMS.initTechStackAdvisor();
    if (advisor && advisor.redraw) redrawHooks.push(advisor.redraw);

    SIMS.initMobilePipelineLab();

    const bizLab = SIMS.initBusinessLab();
    if (bizLab && bizLab.redraw) redrawHooks.push(bizLab.redraw);

    SIMS.initGameLab();

    initTheme();

    if (typeof window.initADAVisitorCounter === "function") {
      window.initADAVisitorCounter();
    }
  });
})();
