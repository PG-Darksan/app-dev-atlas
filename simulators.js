/* ==========================================================================
   アプリ開発技術アトラス (App Development Engineering Atlas) — Interactive Labs
   1. Tech Stack Advisor + 5-Axis Radar Chart (Canvas)
   2. Mobile Rendering Pipeline & Frame Budget Simulator (Canvas)
   3. Enterprise Concurrency Control & Caching/Latency Lab (DOM + Canvas)
   4. Game Loop (Fixed vs Variable) / A* Pathfinding / Multiplayer Netcode Lab (Canvas)
   ========================================================================== */

window.ATLAS_SIMULATORS = (function () {
  "use strict";

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    const read = (v, fb) => (cs.getPropertyValue(v) || "").trim() || fb;
    return {
      bg: read("--canvas-bg", "#faf9f6"),
      grid: read("--canvas-grid", "#e5e2d9"),
      ink: read("--canvas-ink", "#1e293b"),
      muted: read("--canvas-muted", "#64748b"),
      primary: read("--accent-primary", "#1d4ed8"),
      mobile: read("--domain-mobile", "#0f766e"),
      business: read("--domain-business", "#1d4ed8"),
      game: read("--domain-game", "#c2410c"),
      infra: read("--domain-infra", "#b45309"),
      ok: read("--status-ok", "#15803d"),
      warn: read("--status-warn", "#b45309"),
      err: read("--status-err", "#b91c1c"),
      surface: read("--bg-surface", "#ffffff")
    };
  }

  function setupCanvas(canvas, logicalW, logicalH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(logicalW * dpr) || canvas.height !== Math.round(logicalH * dpr)) {
      canvas.width = Math.round(logicalW * dpr);
      canvas.height = Math.round(logicalH * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: logicalW, h: logicalH };
  }

  /* ========================================================================
     1. TECH STACK ADVISOR & 5-AXIS RADAR CHART
     ======================================================================== */
  function initTechStackAdvisor() {
    const domainSel = document.getElementById("adv-domain");
    const platformSel = document.getElementById("adv-platform");
    const teamSel = document.getElementById("adv-team");
    const perfSel = document.getElementById("adv-perf");
    const strictSel = document.getElementById("adv-strict");
    const stackOut = document.getElementById("adv-stack-output");
    const rationaleOut = document.getElementById("adv-rationale");
    const radarCanvas = document.getElementById("advisor-radar-canvas");

    if (!domainSel || !stackOut || !radarCanvas) return;

    function computeRecommendation() {
      const domain = domainSel.value;
      const platform = platformSel.value;
      const team = teamSel.value;
      const perf = perfSel.value;
      const strict = strictSel.value;

      let rec = {
        client: "",
        lang: "",
        arch: "",
        backend: "",
        db: "",
        infra: "",
        scores: [80, 80, 80, 80, 80], // 開発速度, 実行性能, 保守性, 採用容易性, コスト効率
        colorKey: "business",
        rationale: ""
      };

      if (domain === "mobile") {
        rec.colorKey = "mobile";
        if (platform === "ios_only") {
          rec.client = "SwiftUI + UIKit (iOS Native)";
          rec.lang = "Swift 6 (Strict Concurrency)";
          rec.arch = "MVVM / TCA + SwiftData (Offline-First)";
          rec.scores = [78, 98, 92, 74, 72];
          rec.rationale = "iOS専業・最高品質の操作感とOS新機能（Widget/Live Activities/Metal）を最速で引き出せる純正ネイティブ構成です。";
        } else if (perf === "extreme" && team === "large") {
          rec.client = "SwiftUI (iOS) + Jetpack Compose (Android)";
          rec.lang = "Swift 6 / Kotlin (+ KMP共通層)";
          rec.arch = "Clean Architecture + KMP共通ドメイン";
          rec.scores = [62, 99, 96, 78, 58];
          rec.rationale = "大規模チームで妥協のない60/120fps品質を狙う場合、UIは各OSネイティブ、通信・DB・業務ロジックはKotlin Multiplatformで共有するのが現代の王道です。";
        } else if (team === "web_heavy") {
          rec.client = "React Native (New Architecture + Expo)";
          rec.lang = "TypeScript (Webと型・ロジック共有)";
          rec.arch = "Feature-Sliced + TanStack Query + MMKV";
          rec.scores = [92, 84, 86, 95, 90];
          rec.rationale = "WebフロントエンドのTypeScript/React人材をそのまま活かせる構成。Fabric/JSIで旧ブリッジの遅延も大幅に解消されています。";
        } else {
          rec.client = "Flutter (Impeller GPU描画)";
          rec.lang = "Dart 3 (AOTネイティブコンパイル)";
          rec.arch = "Riverpod + Drift(SQLite) + Clean層分離";
          rec.scores = [94, 91, 88, 86, 92];
          rec.rationale = "単一コードベースでiOS/Android同一UIと高フレームレートを両立。少人数〜中規模チームの製品投入速度と品質のバランスが最優秀です。";
        }
        rec.backend = strict === "high" ? "Go / Spring Boot + OpenAPI (BFF)" : "TypeScript (Hono/NestJS) or Go API";
        rec.db = strict === "offline" ? "SQLite(端末SSOT) + PostgreSQL(差分同期)" : "PostgreSQL + Redis + Cloudflare R2";
        rec.infra = "Cloud Run / ECS + Fastlane / EAS + Crashlytics";
      } else if (domain === "business") {
        rec.colorKey = "business";
        if (platform === "desktop_win") {
          rec.client = perf === "extreme" ? "WinUI 3 / WPF (.NET 8/9)" : "Tauri (Rust + React/TypeScript)";
          rec.lang = perf === "extreme" ? "C# 12/13" : "TypeScript + Rust";
          rec.arch = "MVVM + ローカルSQLiteキャッシュ + 帳票PDF";
          rec.scores = perf === "extreme" ? [76, 95, 92, 82, 78] : [85, 92, 88, 78, 88];
          rec.rationale = perf === "extreme"
            ? "Windows業務端末・Active Directory連携・バーコード/周辺機器制御に最強の.NETネイティブ構成です。"
            : "Electronのメモリ消費（数百MB）を回避しつつ、Web技術で高速なマルチOS業務デスクトップを実現するTauri構成です。";
        } else if (team === "small" && strict !== "high") {
          rec.client = "Next.js (TypeScript) + TanStack Table";
          rec.lang = "TypeScript Full-Stack (or kintone併用)";
          rec.arch = "モジュラーモノリス + Zod型バリデーション";
          rec.scores = [94, 82, 85, 94, 92];
          rec.rationale = "少人数で業務SaaS・社内管理システムを素早く立ち上げ、将来の機能拡張にも耐える型安全なTypeScript統一構成です。";
        } else {
          rec.client = "React / Next.js (厳格TypeScript + デザインシステム)";
          rec.lang = strict === "high" ? "Java (Spring Boot) or C# (ASP.NET Core)" : "Go / TypeScript (NestJS)";
          rec.arch = "DDD + モジュラーモノリス + OIDC/SAML SSO";
          rec.scores = [74, 89, 97, 88, 74];
          rec.rationale = "10年保守・厳格な監査・複雑な勘定や在庫トランザクションを支える堅牢なエンタープライズ構成。RLSと監査ログを最初から組み込みます。";
        }
        rec.backend = strict === "high" ? "Spring Boot / ASP.NET Core + Outbox + Kafka" : "Go / NestJS / FastAPI + OpenAPI";
        rec.db = strict === "high" ? "PostgreSQL (HA + RLS + 楽観/悲観ロック) + Redis" : "PostgreSQL + Redis Cache-Aside";
        rec.infra = "AWS/GCP + Terraform IaC + OpenTelemetry + GitHub Actions";
      } else {
        // Game
        rec.colorKey = "game";
        if (platform === "web_instant") {
          rec.client = "Three.js / Babylon.js (WebGPU) or Cocos Creator";
          rec.lang = "TypeScript + WGSLシェーダー";
          rec.arch = "固定タイムステップ + アセット遅延読込";
          rec.scores = [90, 76, 84, 92, 95];
          rec.rationale = "ストア審査や大容量DLなしでURLクリック即プレイが可能。WebGPUの普及によりブラウザでも本格的な3D表現が現実的です。";
        } else if (perf === "extreme") {
          rec.client = "Unreal Engine 5 (Nanite / Lumen / Niagara)";
          rec.lang = "C++ (コア) + Blueprint (演出/試作)";
          rec.arch = "GAS (Gameplay Ability System) + 専用サーバー";
          rec.scores = [60, 99, 86, 68, 56];
          rec.rationale = "AAA級フォトリアル3D・大規模オープンワールド・ハイエンド対戦アクションにおけるデファクト構成です。";
        } else if (team === "small" && strict !== "high") {
          rec.client = "Godot 4 (完全無料 MIT) or Unity Personal";
          rec.lang = "GDScript / C#";
          rec.arch = "シーンツリー + 固定物理ステップ + オブジェクトプール";
          rec.scores = [92, 85, 86, 82, 98];
          rec.rationale = "個人〜少人数での2D/軽量3D開発に最適。ライセンス懸念が少なく、試作からマルチプラットフォーム出力まで高速に回せます。";
        } else {
          rec.client = "Unity (URP + Addressables + DOTS/Burst)";
          rec.lang = "C# (ゼロアロケーション設計)";
          rec.arch = "ECS/MVP分離 + サーバー権威型ライブ運営";
          rec.scores = [86, 90, 88, 92, 82];
          rec.rationale = "スマホゲーム市場の最大エコシステム。アセット配信・広告/課金SDK・中低スペック端末向け最適化ノウハウが圧倒的に豊富です。";
        }
        rec.backend = strict === "high" ? "Dedicated Server (Agones/UDP 60Hz) + Go API" : "Go / C# API + Photon / PlayFab";
        rec.db = "Redis (ランキング/セッション) + MySQL/Spanner + BigQuery分析";
        rec.infra = "Cloudflare R2 (大容量アセット配信) + Kubernetes/Agones + チート検知";
      }

      // Render stack layers
      const items = [
        ["CLIENT / ENGINE", rec.client],
        ["LANGUAGE", rec.lang],
        ["ARCHITECTURE", rec.arch],
        ["BACKEND / NET", rec.backend],
        ["DATABASE / SYNC", rec.db],
        ["INFRA / OPS", rec.infra]
      ];
      stackOut.innerHTML = items
        .map(
          ([k, v]) => `
          <div class="advisor-layer">
            <div class="advisor-layer-k">${k}</div>
            <div class="advisor-layer-v">${v}</div>
          </div>`
        )
        .join("");

      rationaleOut.innerHTML = `<strong>選定理由と設計アドバイス：</strong>${rec.rationale}`;
      drawRadar(rec.scores, rec.colorKey);
    }

    function drawRadar(scores, colorKey) {
      const c = getThemeColors();
      const { ctx, w, h } = setupCanvas(radarCanvas, 320, 270);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2 + 8;
      const radius = 84;
      const labels = ["開発速度", "実行性能", "長期保守性", "採用容易性", "コスト効率"];
      const n = labels.length;
      const accent = c[colorKey] || c.primary;

      // Concentric pentagons
      for (let ring = 1; ring <= 4; ring++) {
        const r = (radius * ring) / 4;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const angle = -Math.PI / 2 + (i * Math.PI * 2) / n;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Axis lines and labels
      ctx.font = '600 11px "Noto Sans JP", sans-serif';
      ctx.fillStyle = c.ink;
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / n;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = c.grid;
        ctx.stroke();

        const lx = cx + Math.cos(angle) * (radius + 24);
        const ly = cy + Math.sin(angle) * (radius + 20);
        ctx.textAlign = Math.abs(Math.cos(angle)) < 0.2 ? "center" : Math.cos(angle) > 0 ? "left" : "right";
        ctx.textBaseline = "middle";
        ctx.fillText(labels[i], lx, ly);
      }

      // Data polygon
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / n;
        const r = (radius * scores[i]) / 100;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = accent + "2b";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Vertices + score text
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / n;
        const r = (radius * scores[i]) / 100;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.strokeStyle = c.surface;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    [domainSel, platformSel, teamSel, perfSel, strictSel].forEach((el) => {
      el.addEventListener("change", computeRecommendation);
    });

    computeRecommendation();
    return { redraw: computeRecommendation };
  }

  /* ========================================================================
     2. MOBILE RENDERING PIPELINE & FRAME BUDGET SIMULATOR
     ======================================================================== */
  function initMobilePipelineLab() {
    const canvas = document.getElementById("mobile-pipeline-canvas");
    if (!canvas) return;

    const fwGroup = document.getElementById("mob-fw-group");
    const hzGroup = document.getElementById("mob-hz-group");
    const loadSel = document.getElementById("mob-workload");
    const spikeBtn = document.getElementById("mob-spike-btn");

    const fpsOut = document.getElementById("mob-fps-out");
    const frameOut = document.getElementById("mob-frame-out");
    const jankOut = document.getElementById("mob-jank-out");
    const memOut = document.getElementById("mob-mem-out");
    const insightEl = document.getElementById("mob-insight");

    const FW_PROFILES = {
      native: {
        name: "Native (SwiftUI / Compose)",
        lanes: ["UI / Main Thread", "Background Worker", "Metal / Vulkan GPU"],
        baseMs: { scroll: 3.1, anim: 4.2, json: 4.8, heavy: 6.4 },
        mem: "58 MB",
        note: "OSのネイティブ描画（Metal / Vulkan）を直接叩くためオーバーヘッド最小。120Hz（8.3ms予算）でも余裕を持って滑らかに描画できます。"
      },
      flutter: {
        name: "Flutter (Dart AOT + Impeller)",
        lanes: ["UI Thread (Dart)", "Raster Thread", "GPU (Impeller)"],
        baseMs: { scroll: 3.6, anim: 4.5, json: 5.9, heavy: 7.4 },
        mem: "84 MB",
        note: "DartのUIスレッドとRasterスレッドが分離され、Impellerが事前コンパイル済みシェーダーでGPU描画するため、複雑なカスタムアニメーションでも高安定です。"
      },
      rn: {
        name: "React Native (Fabric / JSI)",
        lanes: ["JS Thread (Hermes)", "UI / Shadow Tree", "Native GPU"],
        baseMs: { scroll: 5.2, anim: 6.8, json: 9.8, heavy: 11.2 },
        mem: "102 MB",
        note: "JSIにより旧来の非同期JSONブリッジは解消されましたが、JSスレッド側で重い計算を行うとフレーム遅延が起きやすいため、Reanimated（UIスレッド実行）やWorklet活用が鍵です。"
      },
      webview: {
        name: "Hybrid / WebView (PWA)",
        lanes: ["DOM / JS Main", "Style / Layout", "Browser Compositor"],
        baseMs: { scroll: 8.6, anim: 11.4, json: 14.5, heavy: 17.8 },
        mem: "148 MB",
        note: "Web資産を即再利用できる一方、DOM再計算・スタイル解決・ブラウザエンジン常駐コストが重く、120Hz高速スクロールや重いアニメーションではコマ落ち（Jank）しやすくなります。"
      }
    };

    let state = {
      fw: "native",
      hz: 60,
      load: "scroll",
      spikeFrames: 0,
      frameHistory: [],
      droppedCount: 0,
      tick: 0
    };

    for (let i = 0; i < 42; i++) {
      state.frameHistory.push({ ms: 3.5, dropped: false });
    }

    function bindChips(container, key) {
      if (!container) return;
      container.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          container.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          state[key] = key === "hz" ? Number(btn.dataset.val) : btn.dataset.val;
          state.droppedCount = 0;
          updateInsight();
        });
      });
    }

    bindChips(fwGroup, "fw");
    bindChips(hzGroup, "hz");

    if (loadSel) {
      loadSel.addEventListener("change", () => {
        state.load = loadSel.value;
        state.droppedCount = 0;
        updateInsight();
      });
    }

    if (spikeBtn) {
      spikeBtn.addEventListener("click", () => {
        state.spikeFrames = 5;
      });
    }

    function updateInsight() {
      const prof = FW_PROFILES[state.fw];
      const budget = 1000 / state.hz;
      if (insightEl) {
        insightEl.innerHTML = `<strong>${prof.name}（目標 ${state.hz}Hz / 予算 ${budget.toFixed(1)}ms）：</strong>${prof.note}`;
      }
      if (memOut) memOut.textContent = prof.mem;
    }

    let lastStep = 0;
    function step(ts) {
      requestAnimationFrame(step);
      if (ts - lastStep < 140) return;
      lastStep = ts;
      state.tick += 1;

      const prof = FW_PROFILES[state.fw];
      const budget = 1000 / state.hz;
      const base = prof.baseMs[state.load] || 4.0;
      const jitter = Math.sin(state.tick * 0.7) * 0.7 + (Math.random() - 0.5) * 1.1;
      let spike = 0;
      if (state.spikeFrames > 0) {
        spike = state.fw === "native" ? 6.5 : state.fw === "flutter" ? 8.2 : state.fw === "rn" ? 13.5 : 18.0;
        state.spikeFrames -= 1;
      }
      const ms = Math.max(1.8, base + jitter + spike);
      const dropped = ms > budget;
      if (dropped) state.droppedCount += 1;

      state.frameHistory.push({ ms, dropped });
      if (state.frameHistory.length > 42) state.frameHistory.shift();

      const avgMs = state.frameHistory.reduce((s, f) => s + f.ms, 0) / state.frameHistory.length;
      const estFps = Math.min(state.hz, Math.max(12, Math.round(1000 / Math.max(budget, avgMs))));

      if (fpsOut) {
        fpsOut.textContent = `${estFps} fps`;
        fpsOut.className = "readout-value " + (estFps >= state.hz * 0.92 ? "is-ok" : estFps >= state.hz * 0.65 ? "is-warn" : "is-err");
      }
      if (frameOut) {
        frameOut.textContent = `${ms.toFixed(1)} / ${budget.toFixed(1)} ms`;
        frameOut.className = "readout-value " + (dropped ? "is-err" : "is-ok");
      }
      if (jankOut) {
        jankOut.textContent = `${state.droppedCount} 回`;
        jankOut.className = "readout-value " + (state.droppedCount === 0 ? "is-ok" : state.droppedCount < 6 ? "is-warn" : "is-err");
      }

      draw(prof, budget, ms);
    }

    function draw(prof, budget, currentMs) {
      const c = getThemeColors();
      const { ctx, w, h } = setupCanvas(canvas, 680, 260);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      // Top section: 3-lane pipeline diagram
      const laneTop = 18;
      const laneH = 26;
      const laneGap = 8;
      const labelW = 148;
      const barAreaW = w - labelW - 24;
      const maxScaleMs = 24;

      const splits = [0.42, 0.31, 0.27];
      const laneColors = [c.mobile, c.business, c.game];
      let offsetMs = 0;

      prof.lanes.forEach((laneName, idx) => {
        const y = laneTop + idx * (laneH + laneGap);
        ctx.fillStyle = c.ink;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(laneName, 14, y + laneH / 2);

        // Track background
        ctx.fillStyle = c.surface;
        ctx.fillRect(labelW, y, barAreaW, laneH);
        ctx.strokeStyle = c.grid;
        ctx.strokeRect(labelW, y, barAreaW, laneH);

        // Work bar
        const segMs = currentMs * splits[idx];
        const x = labelW + (offsetMs / maxScaleMs) * barAreaW;
        const bw = Math.min(barAreaW - (x - labelW), (segMs / maxScaleMs) * barAreaW);
        if (bw > 0) {
          ctx.fillStyle = currentMs > budget ? c.err : laneColors[idx];
          ctx.fillRect(x, y + 4, Math.max(4, bw), laneH - 8);
        }
        offsetMs += segMs * 0.72; // pipelined overlap
      });

      // Budget vertical line across lanes
      const budgetX = labelW + Math.min(1, budget / maxScaleMs) * barAreaW;
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = c.err;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(budgetX, laneTop - 4);
      ctx.lineTo(budgetX, laneTop + 3 * (laneH + laneGap));
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = c.err;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText(`予算 ${budget.toFixed(1)}ms`, budgetX, laneTop - 8);

      // Bottom section: Rolling Frame Time Histogram
      const chartTop = 136;
      const chartH = 98;
      const chartLeft = 18;
      const chartW = w - 36;

      ctx.fillStyle = c.muted;
      ctx.font = '600 11px "Noto Sans JP", sans-serif';
      ctx.textAlign = "left";
      ctx.fillText("フレーム描画時間タイムライン（赤色バー = コマ落ち / Jank 発生）", chartLeft, chartTop - 10);

      ctx.fillStyle = c.surface;
      ctx.fillRect(chartLeft, chartTop, chartW, chartH);
      ctx.strokeStyle = c.grid;
      ctx.strokeRect(chartLeft, chartTop, chartW, chartH);

      const barGap = 3;
      const count = state.frameHistory.length;
      const bw = (chartW - barGap * (count + 1)) / count;
      const maxBarMs = 26;

      state.frameHistory.forEach((f, i) => {
        const bh = Math.min(chartH - 6, (f.ms / maxBarMs) * (chartH - 6));
        const bx = chartLeft + barGap + i * (bw + barGap);
        const by = chartTop + chartH - bh - 2;
        ctx.fillStyle = f.dropped ? c.err : c.mobile;
        ctx.fillRect(bx, by, bw, bh);
      });

      // Horizontal budget line in histogram
      const byLine = chartTop + chartH - (budget / maxBarMs) * (chartH - 6) - 2;
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = c.err;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(chartLeft, byLine);
      ctx.lineTo(chartLeft + chartW, byLine);
      ctx.stroke();
      ctx.restore();
    }

    updateInsight();
    requestAnimationFrame(step);
  }

  /* ========================================================================
     3. ENTERPRISE CONCURRENCY & CACHING / LATENCY LAB
     ======================================================================== */
  function initBusinessLab() {
    const modeBtns = document.querySelectorAll("[data-biz-tab]");
    const paneTx = document.getElementById("biz-pane-tx");
    const paneCache = document.getElementById("biz-pane-cache");

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        modeBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const tab = btn.dataset.bizTab;
        if (paneTx) paneTx.hidden = tab !== "tx";
        if (paneCache) paneCache.hidden = tab !== "cache";
        if (tab === "cache") renderCacheModel();
      });
    });

    // --- Tab A: Transaction Concurrency Simulator ---
    const strategySel = document.getElementById("tx-strategy");
    const runBtn = document.getElementById("tx-run-btn");
    const lanesWrap = document.getElementById("tx-lanes");
    const stockOut = document.getElementById("tx-stock-out");
    const okOut = document.getElementById("tx-ok-out");
    const integrityOut = document.getElementById("tx-integrity-out");
    const elapsedOut = document.getElementById("tx-elapsed-out");
    const txInsight = document.getElementById("tx-insight");

    function runTxSim() {
      if (!lanesWrap || !strategySel) return;
      const mode = strategySel.value;
      const INITIAL_STOCK = 5;
      const TOTAL_REQ = 8;
      let lanes = [];
      let finalStock = 0;
      let confirmed = 0;
      let integrityOk = true;
      let elapsedMs = 0;
      let note = "";

      if (mode === "none") {
        // Race condition: multiple concurrent readers read stock=5 simultaneously
        for (let i = 0; i < TOTAL_REQ; i++) {
          const start = i * 3;
          lanes.push({
            id: `TX-0${i + 1}`,
            segs: [{ cls: "conflict", left: start, width: 32, text: "READ=5 → WRITE=4" }],
            status: "確定 (重複!)",
            statusCls: "is-err"
          });
        }
        confirmed = 8;
        finalStock = 3; // Lost updates overwrite each other!
        integrityOk = false;
        elapsedMs = 46;
        note = "<strong>致命的な不整合（Lost Update）発生：</strong>在庫5個に対して8件の注文が確定したにもかかわらず、同時上書きでDB在庫は「3」と記録されました。排他制御なしの Read-Modify-Write は実務厳禁です。";
      } else if (mode === "pessimistic") {
        // Serialized via SELECT FOR UPDATE row lock
        for (let i = 0; i < TOTAL_REQ; i++) {
          const waitW = i * 10;
          const ok = i < INITIAL_STOCK;
          const segs = [];
          if (waitW > 0) segs.push({ cls: "wait", left: 2, width: waitW, text: waitW > 18 ? "LOCK待ち" : "" });
          segs.push({ cls: ok ? "ok" : "retry", left: 2 + waitW, width: 10, text: ok ? "確定" : "在庫切" });
          lanes.push({
            id: `TX-0${i + 1}`,
            segs,
            status: ok ? `確定 (残${INITIAL_STOCK - i - 1})` : "在庫切れ拒否",
            statusCls: ok ? "is-ok" : "is-warn"
          });
        }
        confirmed = 5;
        finalStock = 0;
        integrityOk = true;
        elapsedMs = 185;
        note = "<strong>悲観ロック（SELECT ... FOR UPDATE）：</strong>対象行を物理的にロックし直列化するため100%整合性を保てます。ただし人気商品へアクセスが集中するとロック待ち行列が長くなり、接続プール枯渇リスクがあります。";
      } else if (mode === "optimistic") {
        // Version CAS check with retries
        const schedule = [
          { segs: [{ cls: "ok", left: 4, width: 22, text: "v1→v2 確定" }], status: "確定 (v2)", statusCls: "is-ok" },
          { segs: [{ cls: "retry", left: 5, width: 18, text: "衝突" }, { cls: "ok", left: 25, width: 22, text: "再試行 v2→v3" }], status: "再試行で確定", statusCls: "is-ok" },
          { segs: [{ cls: "retry", left: 6, width: 18, text: "衝突" }, { cls: "ok", left: 48, width: 20, text: "v3→v4" }], status: "再試行で確定", statusCls: "is-ok" },
          { segs: [{ cls: "ok", left: 26, width: 19, text: "v4→v5" }], status: "確定 (v5)", statusCls: "is-ok" },
          { segs: [{ cls: "retry", left: 10, width: 18, text: "衝突" }, { cls: "ok", left: 68, width: 20, text: "v5→v6" }], status: "再試行で確定", statusCls: "is-ok" },
          { segs: [{ cls: "retry", left: 28, width: 22, text: "衝突→在庫0" }], status: "在庫切れ", statusCls: "is-warn" },
          { segs: [{ cls: "retry", left: 42, width: 22, text: "衝突→在庫0" }], status: "在庫切れ", statusCls: "is-warn" },
          { segs: [{ cls: "retry", left: 54, width: 22, text: "衝突→在庫0" }], status: "在庫切れ", statusCls: "is-warn" }
        ];
        lanes = schedule.map((s, i) => ({ id: `TX-0${i + 1}`, ...s }));
        confirmed = 5;
        finalStock = 0;
        integrityOk = true;
        elapsedMs = 112;
        note = "<strong>楽観ロック（UPDATE ... WHERE id=? AND version=?）：</strong>読み取り時にロックを持たず更新時にバージョン一致を検証します。衝突が稀な通常業務画面で最高のスループットを発揮します。";
      } else {
        // Async Queue (Kafka / SQS FIFO)
        for (let i = 0; i < TOTAL_REQ; i++) {
          const ok = i < INITIAL_STOCK;
          lanes.push({
            id: `TX-0${i + 1}`,
            segs: [
              { cls: "run", left: 2 + i * 2, width: 12, text: "受付" },
              { cls: ok ? "ok" : "retry", left: 22 + i * 9, width: 9, text: ok ? "引当" : "0" }
            ],
            status: ok ? "非同期確定" : "在庫切れ通知",
            statusCls: ok ? "is-ok" : "is-warn"
          });
        }
        confirmed = 5;
        finalStock = 0;
        integrityOk = true;
        elapsedMs = 78;
        note = "<strong>非同期メッセージキュー（FIFO Queue / Worker直列処理）：</strong>APIは即座に受付応答（202 Accepted）を返し、裏側の専用ワーカーが単一ストリームで在庫を減算。人気チケット争奪戦のような超バーストに最適です。";
      }

      lanesWrap.innerHTML = lanes
        .map(
          (l) => `
          <div class="tx-lane">
            <span class="tx-lane-id">${l.id}</span>
            <div class="tx-bar-track">
              ${l.segs
                .map(
                  (s) =>
                    `<div class="tx-bar-seg ${s.cls}" style="left:${s.left}%; width:${s.width}%;">${s.text}</div>`
                )
                .join("")}
            </div>
            <span class="tx-lane-status ${l.statusCls}">${l.status}</span>
          </div>`
        )
        .join("");

      if (stockOut) stockOut.textContent = `${finalStock} / ${INITIAL_STOCK}`;
      if (okOut) okOut.textContent = `${confirmed} 件`;
      if (integrityOut) {
        integrityOut.textContent = integrityOk ? "整合性 OK" : "在庫破綻!";
        integrityOut.className = "readout-value " + (integrityOk ? "is-ok" : "is-err");
      }
      if (elapsedOut) elapsedOut.textContent = `${elapsedMs} ms`;
      if (txInsight) txInsight.innerHTML = note;
    }

    if (strategySel) strategySel.addEventListener("change", runTxSim);
    if (runBtn) runBtn.addEventListener("click", runTxSim);
    runTxSim();

    // --- Tab B: Caching & Latency Calculator ---
    const qpsSlider = document.getElementById("cache-qps");
    const hitSlider = document.getElementById("cache-hit");
    const repSlider = document.getElementById("cache-replicas");
    const writeSlider = document.getElementById("cache-write");
    const cacheCanvas = document.getElementById("biz-cache-canvas");

    const qpsVal = document.getElementById("cache-qps-val");
    const hitVal = document.getElementById("cache-hit-val");
    const repVal = document.getElementById("cache-replicas-val");
    const writeVal = document.getElementById("cache-write-val");

    const p95Out = document.getElementById("cache-p95-out");
    const dbQpsOut = document.getElementById("cache-dbqps-out");
    const loadOut = document.getElementById("cache-load-out");
    const cacheInsight = document.getElementById("cache-insight");

    function renderCacheModel() {
      if (!qpsSlider || !cacheCanvas) return;
      const totalQps = Number(qpsSlider.value);
      const hitRate = Number(hitSlider.value) / 100;
      const replicas = Number(repSlider.value);
      const writeRatio = Number(writeSlider.value) / 100;

      if (qpsVal) qpsVal.textContent = `${totalQps.toLocaleString()} req/s`;
      if (hitVal) hitVal.textContent = `${Math.round(hitRate * 100)}%`;
      if (repVal) repVal.textContent = `${replicas} 台`;
      if (writeVal) writeVal.textContent = `${Math.round(writeRatio * 100)}%`;

      const writeQps = Math.round(totalQps * writeRatio);
      const readQps = totalQps - writeQps;
      const redisServed = Math.round(readQps * hitRate);
      const dbReadMiss = readQps - redisServed;
      const primaryReads = replicas > 0 ? Math.round(dbReadMiss * 0.15) : dbReadMiss;
      const replicaReads = dbReadMiss - primaryReads;
      const primaryLoadQps = writeQps + primaryReads;
      const primaryCap = 2400; // simulated PostgreSQL primary comfortable QPS
      const loadPct = Math.round((primaryLoadQps / primaryCap) * 100);

      // Compute simulated p95 latency
      const congestion = loadPct > 85 ? (loadPct - 85) * 6.5 : 0;
      const avgLatency =
        (redisServed * 6 + replicaReads * 26 + primaryLoadQps * (34 + congestion)) / Math.max(1, totalQps);
      const p95 = Math.round(avgLatency * 1.9 + congestion);

      if (p95Out) {
        p95Out.textContent = `${p95} ms`;
        p95Out.className = "readout-value " + (p95 < 90 ? "is-ok" : p95 < 220 ? "is-warn" : "is-err");
      }
      if (dbQpsOut) dbQpsOut.textContent = `${primaryLoadQps.toLocaleString()} qps`;
      if (loadOut) {
        loadOut.textContent = `${loadPct}%`;
        loadOut.className = "readout-value " + (loadPct < 65 ? "is-ok" : loadPct < 90 ? "is-warn" : "is-err");
      }

      if (cacheInsight) {
        if (loadPct >= 95) {
          cacheInsight.innerHTML =
            "<strong>DBプライマリ飽和警告：</strong>書き込み・キャッシュミスがPrimary DBの許容限界を超過しています。Redisキャッシュヒット率引き上げ・Read Replica追加・非同期書き込みバッファ（Kafka/SQS）導入が必要です。";
        } else if (hitRate < 0.5 && writeRatio < 0.3) {
          cacheInsight.innerHTML =
            "<strong>最適化の余地あり：</strong>参照比率が高い業務ワークロードです。マスターデータや一覧結果をRedisへCache-AsideするだけでDB負荷とp95レイテンシを劇的に削減できます。";
        } else {
          cacheInsight.innerHTML = `<strong>健全なスケーリング構成：</strong>総トラフィック ${totalQps.toLocaleString()} req/s のうち ${redisServed.toLocaleString()} req/s をRedisがサブミリ秒で吸収し、Primary DB負荷を ${loadPct}% に抑えています。`;
        }
      }

      // Draw pipeline flow canvas
      const c = getThemeColors();
      const { ctx, w, h } = setupCanvas(cacheCanvas, 660, 225);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      const drawNode = (x, y, nw, nh, title, sub, strokeCol) => {
        ctx.fillStyle = c.surface;
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(x, y, nw, nh, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = c.ink;
        ctx.font = '700 12px "Noto Sans JP", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(title, x + nw / 2, y + 22);

        ctx.fillStyle = c.muted;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(sub, x + nw / 2, y + 42);
      };

      const drawEdge = (x1, y1, x2, y2, label, col, thick) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = Math.max(1.5, Math.min(6, thick));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        ctx.font = '700 10px "JetBrains Mono", monospace';
        const tw = ctx.measureText(label).width;
        const padX = 6;
        const boxW = tw + padX * 2;
        const boxH = 17;

        ctx.fillStyle = c.bg;
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(mx - boxW / 2, my - boxH / 2, boxW, boxH, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, mx, my + 0.5);
      };

      // Edges
      drawEdge(142, 112, 226, 112, `${totalQps}`, c.business, 4);
      drawEdge(356, 94, 466, 46, `Hit ${redisServed}`, c.ok, (redisServed / Math.max(1, totalQps)) * 7);
      drawEdge(356, 112, 466, 112, `Pri ${primaryLoadQps}`, loadPct >= 90 ? c.err : c.business, (primaryLoadQps / Math.max(1, totalQps)) * 7);
      drawEdge(356, 130, 466, 178, `Rep ${replicaReads}`, c.mobile, (replicaReads / Math.max(1, totalQps)) * 7);

      // Nodes
      drawNode(16, 84, 126, 56, "Clients / App", `${totalQps} req/s`, c.ink);
      drawNode(226, 84, 130, 56, "API / BFF層", `Write ${Math.round(writeRatio * 100)}%`, c.business);
      drawNode(466, 18, 178, 56, "Redis Cache", `${redisServed} qps (~1ms)`, c.ok);
      drawNode(466, 84, 178, 56, "Primary DB", `${primaryLoadQps} qps (${loadPct}%)`, loadPct >= 90 ? c.err : c.business);
      drawNode(466, 150, 178, 56, `Read Replica ×${replicas}`, `${replicaReads} qps`, replicas > 0 ? c.mobile : c.grid);
    }

    [qpsSlider, hitSlider, repSlider, writeSlider].forEach((s) => {
      if (s) s.addEventListener("input", renderCacheModel);
    });

    return { redraw: renderCacheModel };
  }

  /* ========================================================================
     4. GAME ENGINE LIVE CANVAS LAB (3 INTERACTIVE MODES)
     Mode A: Fixed vs Variable Timestep Physics
     Mode B: A* vs Dijkstra Pathfinding Interactive Grid
     Mode C: Multiplayer Netcode (Prediction + Reconciliation + RTT Lag)
     ======================================================================== */
  function initGameLab() {
    const canvas = document.getElementById("game-lab-canvas");
    if (!canvas) return;

    const modeBtns = document.querySelectorAll("[data-game-mode]");
    const ctrlLoop = document.getElementById("game-ctrl-loop");
    const ctrlAstar = document.getElementById("game-ctrl-astar");
    const ctrlNet = document.getElementById("game-ctrl-net");

    const r1Label = document.getElementById("game-r1-label");
    const r1Val = document.getElementById("game-r1-val");
    const r2Label = document.getElementById("game-r2-label");
    const r2Val = document.getElementById("game-r2-val");
    const r3Label = document.getElementById("game-r3-label");
    const r3Val = document.getElementById("game-r3-val");
    const insightEl = document.getElementById("game-insight");

    let activeMode = "loop";

    // --- Mode A state (Fixed vs Variable Timestep) ---
    const fpsSlider = document.getElementById("gl-fps");
    const fpsLabel = document.getElementById("gl-fps-val");
    const spikeChk = document.getElementById("gl-spike");
    const resetLoopBtn = document.getElementById("gl-loop-reset");

    const loopState = {
      wallX: 430,
      wallW: 12,
      fixedX: 60,
      fixedVx: 360,
      fixedHits: 0,
      fixedTunnels: 0,
      varX: 60,
      varVx: 360,
      varHits: 0,
      varTunnels: 0,
      accum: 0,
      frameCounter: 0
    };

    function resetLoop() {
      loopState.fixedX = 60;
      loopState.fixedVx = 360;
      loopState.fixedHits = 0;
      loopState.fixedTunnels = 0;
      loopState.varX = 60;
      loopState.varVx = 360;
      loopState.varHits = 0;
      loopState.varTunnels = 0;
      loopState.accum = 0;
    }

    if (resetLoopBtn) resetLoopBtn.addEventListener("click", resetLoop);

    // --- Mode B state (A* Pathfinding) ---
    const algoSel = document.getElementById("gl-algo");
    const weightSlider = document.getElementById("gl-weight");
    const weightVal = document.getElementById("gl-weight-val");
    const astarRunBtn = document.getElementById("gl-astar-run");
    const astarPresetBtn = document.getElementById("gl-astar-preset");
    const astarClearBtn = document.getElementById("gl-astar-clear");

    const COLS = 28;
    const ROWS = 14;
    const astar = {
      walls: new Set(),
      start: [2, 7],
      goal: [25, 7],
      closed: [],
      open: [],
      path: [],
      running: false,
      visitedCount: 0,
      stepsQueue: [],
      stepIdx: 0,
      isDrawing: false,
      drawVal: true
    };

    const keyOf = (x, y) => `${x},${y}`;

    function loadMazePreset() {
      astar.walls.clear();
      for (let y = 1; y <= 11; y++) astar.walls.add(keyOf(9, y));
      astar.walls.delete(keyOf(9, 10));
      for (let y = 2; y <= 12; y++) astar.walls.add(keyOf(16, y));
      astar.walls.delete(keyOf(16, 3));
      for (let x = 9; x <= 21; x++) astar.walls.add(keyOf(x, 6));
      astar.walls.delete(keyOf(13, 6));
      astar.walls.delete(keyOf(19, 6));
      computeAstar();
    }

    function computeAstar() {
      const algo = algoSel ? algoSel.value : "astar";
      const hWeight = algo === "dijkstra" ? 0 : Number(weightSlider ? weightSlider.value : 1);
      if (weightVal) weightVal.textContent = algo === "dijkstra" ? "0.0 (Dijkstra)" : hWeight.toFixed(1);

      const sKey = keyOf(astar.start[0], astar.start[1]);
      const gKey = keyOf(astar.goal[0], astar.goal[1]);
      const gScore = new Map([[sKey, 0]]);
      const cameFrom = new Map();
      const closedSet = new Set();
      const openList = [{ x: astar.start[0], y: astar.start[1], f: 0 }];
      const order = [];

      const heuristic = (x, y) => (Math.abs(x - astar.goal[0]) + Math.abs(y - astar.goal[1])) * hWeight;

      let found = false;
      while (openList.length > 0) {
        openList.sort((a, b) => a.f - b.f);
        const cur = openList.shift();
        const ck = keyOf(cur.x, cur.y);
        if (closedSet.has(ck)) continue;
        closedSet.add(ck);
        order.push([cur.x, cur.y]);

        if (ck === gKey) {
          found = true;
          break;
        }

        const dirs = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1]
        ];
        for (const [dx, dy] of dirs) {
          const nx = cur.x + dx;
          const ny = cur.y + dy;
          if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) continue;
          const nk = keyOf(nx, ny);
          if (astar.walls.has(nk) || closedSet.has(nk)) continue;
          const tentative = (gScore.get(ck) || 0) + 1;
          if (!gScore.has(nk) || tentative < gScore.get(nk)) {
            gScore.set(nk, tentative);
            cameFrom.set(nk, ck);
            openList.push({ x: nx, y: ny, f: tentative + heuristic(nx, ny) });
          }
        }
      }

      const path = [];
      if (found) {
        let cur = gKey;
        while (cur) {
          const [px, py] = cur.split(",").map(Number);
          path.unshift([px, py]);
          cur = cameFrom.get(cur);
        }
      }

      astar.stepsQueue = order;
      astar.path = path;
      astar.stepIdx = 0;
      astar.running = true;
      astar.visitedCount = order.length;
    }

    if (astarRunBtn) astarRunBtn.addEventListener("click", computeAstar);
    if (astarPresetBtn) astarPresetBtn.addEventListener("click", loadMazePreset);
    if (astarClearBtn) {
      astarClearBtn.addEventListener("click", () => {
        astar.walls.clear();
        computeAstar();
      });
    }
    if (algoSel) algoSel.addEventListener("change", computeAstar);
    if (weightSlider) weightSlider.addEventListener("input", computeAstar);

    // Canvas mouse/pointer drawing for A* walls
    function toggleGridCell(evt, setDrawMode) {
      if (activeMode !== "astar") return;
      const rect = canvas.getBoundingClientRect();
      const x = ((evt.clientX - rect.left) / rect.width) * 680;
      const y = ((evt.clientY - rect.top) / rect.height) * 320;
      const cellW = 680 / COLS;
      const cellH = 320 / ROWS;
      const gx = Math.floor(x / cellW);
      const gy = Math.floor(y / cellH);
      if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS) return;
      const k = keyOf(gx, gy);
      if (k === keyOf(astar.start[0], astar.start[1]) || k === keyOf(astar.goal[0], astar.goal[1])) return;
      if (setDrawMode) astar.drawVal = !astar.walls.has(k);
      if (astar.drawVal) astar.walls.add(k);
      else astar.walls.delete(k);
      computeAstar();
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (activeMode !== "astar") return;
      astar.isDrawing = true;
      toggleGridCell(e, true);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (activeMode === "astar" && astar.isDrawing) toggleGridCell(e, false);
    });
    window.addEventListener("pointerup", () => {
      astar.isDrawing = false;
    });

    // --- Mode C state (Multiplayer Netcode) ---
    const rttSlider = document.getElementById("gl-rtt");
    const rttVal = document.getElementById("gl-rtt-val");
    const lossSlider = document.getElementById("gl-loss");
    const lossVal = document.getElementById("gl-loss-val");
    const autoChk = document.getElementById("gl-auto");
    const dpadBtns = document.querySelectorAll("[data-dpad]");

    const net = {
      angle: 0,
      input: { x: 0, y: 0 },
      predPos: { x: 170, y: 160 },
      serverPos: { x: 170, y: 160 },
      rawClientPos: { x: 170, y: 160 },
      inFlightToServer: [],
      inFlightToClient: [],
      packetsDropped: 0,
      reconciles: 0
    };

    dpadBtns.forEach((btn) => {
      const dir = btn.dataset.dpad;
      const setDir = (on) => {
        if (autoChk && on) autoChk.checked = false;
        if (dir === "left") net.input.x = on ? -1 : 0;
        if (dir === "right") net.input.x = on ? 1 : 0;
        if (dir === "up") net.input.y = on ? -1 : 0;
        if (dir === "down") net.input.y = on ? 1 : 0;
      };
      btn.addEventListener("pointerdown", () => setDir(true));
      btn.addEventListener("pointerup", () => setDir(false));
      btn.addEventListener("pointerleave", () => setDir(false));
    });

    function switchMode(mode) {
      activeMode = mode;
      modeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.gameMode === mode));
      if (ctrlLoop) ctrlLoop.hidden = mode !== "loop";
      if (ctrlAstar) ctrlAstar.hidden = mode !== "astar";
      if (ctrlNet) ctrlNet.hidden = mode !== "net";

      if (mode === "loop") {
        resetLoop();
        if (r1Label) r1Label.textContent = "固定ステップ衝突";
        if (r2Label) r2Label.textContent = "可変ステップすり抜け";
        if (r3Label) r3Label.textContent = "物理刻み幅";
        if (insightEl) {
          insightEl.innerHTML =
            "<strong>固定タイムステップ（FixedUpdate）の重要性：</strong>FPSを15fps程度に下げるか「GCスパイク注入」をONにすると、下段の可変タイムステップ弾が薄い壁をすり抜ける（トンネリング）のに対し、上段の固定タイムステップは常に正確に反射します。";
        }
      } else if (mode === "astar") {
        if (astar.walls.size === 0) loadMazePreset();
        else computeAstar();
        if (r1Label) r1Label.textContent = "探索ノード数";
        if (r2Label) r2Label.textContent = "最短パス長";
        if (r3Label) r3Label.textContent = "探索アルゴリズム";
        if (insightEl) {
          insightEl.innerHTML =
            "<strong>A*経路探索（クリック＆ドラッグで壁を描画可能）：</strong>ダイクストラ法は全方位へ均等に探索するため無駄が多いのに対し、A*はゴールまでの推定距離ヒューリスティック h(n) を使って探索ノード数を大幅に削減します。";
        }
      } else {
        if (r1Label) r1Label.textContent = "往復遅延 (RTT)";
        if (r2Label) r2Label.textContent = "欠損パケット累計";
        if (r3Label) r3Label.textContent = "予測ズレ誤差";
        if (insightEl) {
          insightEl.innerHTML =
            "<strong>クライアント予測 ＆ サーバー権威型リコンシリエーション：</strong>RTT遅延を200ms以上に上げると、左側の「未予測クライアント」は操作に対して大きく遅れてカクつきますが、右側の「クライアント予測＋補間」は即応性とサーバー整合性を両立します。";
        }
      }
    }

    modeBtns.forEach((b) => b.addEventListener("click", () => switchMode(b.dataset.gameMode)));

    let lastTs = performance.now();
    let loopTickAccum = 0;

    function animate(now) {
      requestAnimationFrame(animate);
      const rawDt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;

      const c = getThemeColors();
      const { ctx, w, h } = setupCanvas(canvas, 680, 320);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      if (activeMode === "loop") {
        const simFps = Number(fpsSlider ? fpsSlider.value : 30);
        if (fpsLabel) fpsLabel.textContent = `${simFps} fps`;
        const injectSpike = spikeChk ? spikeChk.checked : false;
        const stepInterval = 1 / simFps;

        loopTickAccum += rawDt;
        if (loopTickAccum >= stepInterval) {
          loopState.frameCounter += 1;
          let frameDt = loopTickAccum;
          loopTickAccum = 0;
          if (injectSpike && loopState.frameCounter % 18 === 0) {
            frameDt = 0.14; // Simulate a 140ms GC / shader stutter!
          }

          // Top: Fixed timestep (1/60s substeps)
          const fixedDt = 1 / 60;
          loopState.accum += frameDt;
          while (loopState.accum >= fixedDt) {
            const nextX = loopState.fixedX + loopState.fixedVx * fixedDt;
            if (
              (loopState.fixedVx > 0 && loopState.fixedX <= loopState.wallX && nextX + 9 >= loopState.wallX) ||
              (loopState.fixedVx < 0 && loopState.fixedX >= loopState.wallX + loopState.wallW && nextX - 9 <= loopState.wallX + loopState.wallW)
            ) {
              loopState.fixedVx *= -1;
              loopState.fixedHits += 1;
            } else {
              loopState.fixedX = nextX;
            }
            if (loopState.fixedX < 28) {
              loopState.fixedX = 28;
              loopState.fixedVx = Math.abs(loopState.fixedVx);
            }
            if (loopState.fixedX > w - 28) {
              loopState.fixedX = w - 28;
              loopState.fixedVx = -Math.abs(loopState.fixedVx);
            }
            loopState.accum -= fixedDt;
          }

          // Bottom: Variable timestep (naive point-in-box check fails on large dt!)
          loopState.varX += loopState.varVx * frameDt;
          if (loopState.varX + 9 >= loopState.wallX && loopState.varX - 9 <= loopState.wallX + loopState.wallW) {
            loopState.varVx *= -1;
            loopState.varHits += 1;
            loopState.varX = loopState.varVx < 0 ? loopState.wallX - 10 : loopState.wallX + loopState.wallW + 10;
          } else if (loopState.varVx > 0 && loopState.varX > loopState.wallX + loopState.wallW + 14) {
            // Tunneled straight through the wall!
            loopState.varTunnels += 1;
            loopState.varX = 60;
          }
          if (loopState.varX < 28) {
            loopState.varX = 28;
            loopState.varVx = Math.abs(loopState.varVx);
          }
          if (loopState.varX > w - 28) {
            loopState.varX = 60;
          }
        }

        // Render divider
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();

        // Draw walls
        ctx.fillStyle = c.ink;
        ctx.fillRect(loopState.wallX, 34, loopState.wallW, 102);
        ctx.fillRect(loopState.wallX, h / 2 + 34, loopState.wallW, 102);

        // Labels
        ctx.font = '700 12px "Noto Sans JP", sans-serif';
        ctx.fillStyle = c.ok;
        ctx.textAlign = "left";
        ctx.fillText("上段：固定タイムステップ (FixedUpdate 1/60s) — 薄い壁でも必ず正確に反射", 18, 22);
        ctx.fillStyle = c.err;
        ctx.fillText("下段：可変タイムステップ (deltaTime直計算) — 低FPS/スパイクで壁をすり抜け発生", 18, h / 2 + 22);

        // Fixed ball
        ctx.beginPath();
        ctx.arc(loopState.fixedX, 85, 10, 0, Math.PI * 2);
        ctx.fillStyle = c.ok;
        ctx.fill();

        // Variable ball
        ctx.beginPath();
        ctx.arc(loopState.varX, h / 2 + 85, 10, 0, Math.PI * 2);
        ctx.fillStyle = c.game;
        ctx.fill();

        if (r1Val) {
          r1Val.textContent = `${loopState.fixedHits} 回 (すり抜け0)`;
          r1Val.className = "readout-value is-ok";
        }
        if (r2Val) {
          r2Val.textContent = `${loopState.varTunnels} 回`;
          r2Val.className = "readout-value " + (loopState.varTunnels > 0 ? "is-err" : "is-ok");
        }
        if (r3Val) {
          r3Val.textContent = "16.67 ms 固定";
          r3Val.className = "readout-value";
        }
      } else if (activeMode === "astar") {
        if (astar.running && astar.stepIdx < astar.stepsQueue.length) {
          astar.stepIdx = Math.min(astar.stepsQueue.length, astar.stepIdx + 4);
        }

        const cellW = w / COLS;
        const cellH = h / ROWS;

        // Visited cells
        for (let i = 0; i < astar.stepIdx; i++) {
          const [vx, vy] = astar.stepsQueue[i];
          ctx.fillStyle = c.business + "30";
          ctx.fillRect(vx * cellW + 1, vy * cellH + 1, cellW - 2, cellH - 2);
        }

        // Final path when exploration finishes
        if (astar.stepIdx >= astar.stepsQueue.length && astar.path.length > 0) {
          astar.path.forEach(([px, py]) => {
            ctx.fillStyle = c.game;
            ctx.fillRect(px * cellW + 3, py * cellH + 3, cellW - 6, cellH - 6);
          });
        }

        // Walls
        astar.walls.forEach((wk) => {
          const [wx, wy] = wk.split(",").map(Number);
          ctx.fillStyle = c.ink;
          ctx.fillRect(wx * cellW + 1, wy * cellH + 1, cellW - 2, cellH - 2);
        });

        // Start & Goal
        const [sx, sy] = astar.start;
        const [gx, gy] = astar.goal;
        ctx.fillStyle = c.ok;
        ctx.fillRect(sx * cellW + 2, sy * cellH + 2, cellW - 4, cellH - 4);
        ctx.fillStyle = c.err;
        ctx.fillRect(gx * cellW + 2, gy * cellH + 2, cellW - 4, cellH - 4);

        // Grid lines
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 0.8;
        for (let x = 0; x <= COLS; x++) {
          ctx.beginPath();
          ctx.moveTo(x * cellW, 0);
          ctx.lineTo(x * cellW, h);
          ctx.stroke();
        }
        for (let y = 0; y <= ROWS; y++) {
          ctx.beginPath();
          ctx.moveTo(0, y * cellH);
          ctx.lineTo(w, y * cellH);
          ctx.stroke();
        }

        ctx.fillStyle = "#ffffff";
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("S", sx * cellW + cellW / 2, sy * cellH + cellH / 2);
        ctx.fillText("G", gx * cellW + cellW / 2, gy * cellH + cellH / 2);

        if (r1Val) {
          r1Val.textContent = `${astar.visitedCount} ノード`;
          r1Val.className = "readout-value";
        }
        if (r2Val) {
          r2Val.textContent = astar.path.length ? `${astar.path.length - 1} マス` : "到達不可";
          r2Val.className = "readout-value " + (astar.path.length ? "is-ok" : "is-err");
        }
        if (r3Val) {
          r3Val.textContent = algoSel && algoSel.value === "dijkstra" ? "Dijkstra (h=0)" : "A* (Manhattan)";
          r3Val.className = "readout-value";
        }
      } else {
        // Mode C: Multiplayer Netcode
        const rttMs = Number(rttSlider ? rttSlider.value : 140);
        const lossPct = Number(lossSlider ? lossSlider.value : 5);
        if (rttVal) rttVal.textContent = `${rttMs} ms`;
        if (lossVal) lossVal.textContent = `${lossPct}%`;

        const oneWay = rttMs / 2;
        const speed = 135;

        let vx = net.input.x;
        let vy = net.input.y;
        if (autoChk && autoChk.checked) {
          net.angle += rawDt * 1.65;
          const targetX = 170 + Math.cos(net.angle) * 95;
          const targetY = 175 + Math.sin(net.angle * 1.5) * 65;
          vx = (targetX - net.predPos.x) * 0.04;
          vy = (targetY - net.predPos.y) * 0.04;
        }

        // Immediate client-side prediction
        net.predPos.x = Math.max(30, Math.min(310, net.predPos.x + vx * speed * rawDt));
        net.predPos.y = Math.max(55, Math.min(290, net.predPos.y + vy * speed * rawDt));

        // Send input packet to server
        if (Math.random() * 100 >= lossPct) {
          net.inFlightToServer.push({
            deliverAt: now + oneWay,
            x: net.predPos.x,
            y: net.predPos.y
          });
        } else {
          net.packetsDropped += 1;
        }

        // Server processes arrived packets
        while (net.inFlightToServer.length > 0 && net.inFlightToServer[0].deliverAt <= now) {
          const pkt = net.inFlightToServer.shift();
          net.serverPos.x = pkt.x;
          net.serverPos.y = pkt.y;
          if (Math.random() * 100 >= lossPct) {
            net.inFlightToClient.push({
              deliverAt: now + oneWay,
              x: net.serverPos.x,
              y: net.serverPos.y
            });
          } else {
            net.packetsDropped += 1;
          }
        }

        // Raw client only updates when server snapshot returns
        while (net.inFlightToClient.length > 0 && net.inFlightToClient[0].deliverAt <= now) {
          const snap = net.inFlightToClient.shift();
          net.rawClientPos.x = snap.x;
          net.rawClientPos.y = snap.y;
        }

        // Draw Split Arenas
        ctx.strokeStyle = c.grid;
        ctx.beginPath();
        ctx.moveTo(w / 2, 0);
        ctx.lineTo(w / 2, h);
        ctx.stroke();

        ctx.font = '700 12px "Noto Sans JP", sans-serif';
        ctx.textAlign = "left";
        ctx.fillStyle = c.err;
        ctx.fillText("未予測クライアント（サーバー応答待ち）", 16, 24);
        ctx.fillStyle = c.ok;
        ctx.fillText("クライアント予測 ＋ リコンシリエーション", w / 2 + 16, 24);

        // Legend
        ctx.font = '500 10px "Noto Sans JP", sans-serif';
        ctx.fillStyle = c.muted;
        ctx.fillText("枠線円 = 最新の自分の操作目標 / 塗り円 = 画面表示位置", 16, 40);
        ctx.fillText("点線円 = サーバー権威位置 / 塗り円 = 予測表示位置", w / 2 + 16, 40);

        // Left Arena: Target (ghost) vs Raw delayed client
        ctx.beginPath();
        ctx.arc(net.predPos.x, net.predPos.y, 12, 0, Math.PI * 2);
        ctx.strokeStyle = c.muted;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(net.rawClientPos.x, net.rawClientPos.y);
        ctx.lineTo(net.predPos.x, net.predPos.y);
        ctx.strokeStyle = c.err + "88";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(net.rawClientPos.x, net.rawClientPos.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = c.err;
        ctx.fill();

        // Right Arena: Server truth (dashed) vs Predicted client (instant!)
        const rx = w / 2;
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(rx + net.serverPos.x, net.serverPos.y, 12, 0, Math.PI * 2);
        ctx.strokeStyle = c.business;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(rx + net.predPos.x, net.predPos.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = c.ok;
        ctx.fill();

        const lagErr = Math.round(Math.hypot(net.predPos.x - net.rawClientPos.x, net.predPos.y - net.rawClientPos.y));
        if (r1Val) {
          r1Val.textContent = `${rttMs} ms`;
          r1Val.className = "readout-value " + (rttMs < 80 ? "is-ok" : rttMs < 180 ? "is-warn" : "is-err");
        }
        if (r2Val) {
          r2Val.textContent = `${net.packetsDropped} pkt`;
          r2Val.className = "readout-value";
        }
        if (r3Val) {
          r3Val.textContent = `未予測ズレ ${lagErr}px`;
          r3Val.className = "readout-value " + (lagErr < 18 ? "is-ok" : "is-warn");
        }
      }
    }

    switchMode("loop");
    requestAnimationFrame(animate);
  }

  return {
    initTechStackAdvisor,
    initMobilePipelineLab,
    initBusinessLab,
    initGameLab
  };
})();
