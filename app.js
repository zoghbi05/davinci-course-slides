/* ==========================================================================
   app.js — محرك العرض التقديمي التفاعلي (RTL / DaVinci Resolve Theme)
   --------------------------------------------------------------------------
   الميزات:
   - عرض الأنماط الأربعة: hero, split, comparison, grid
   - مخططات SVG هندسية مدمجة لشرائح split (مع دعم image أو placeholder)
   - التنقل بلوحة المفاتيح:
       ArrowLeft / Space  -> الشريحة التالية (اتجاه القراءة RTL)
       ArrowRight         -> الشريحة السابقة
       Home / End         -> البداية / النهاية
       M                  -> فتح/إغلاق فهرس الوحدات الجانبي
       N                  -> إظهار/إخفاء ملاحظات المحاضر
       F                  -> تبديل وضع ملء الشاشة
       Escape             -> إغلاق القوائم المفتوحة
   - مؤقت جلسة حي داخل نافذة ملاحظات المحاضر
   - حفظ ومزامنة رقم الشريحة مع رابط الصفحة (#slide-N)
   ========================================================================== */

(() => {
  "use strict";

  const modules = Array.isArray(window.COURSE_MODULES)
    ? window.COURSE_MODULES
    : typeof COURSE_MODULES !== "undefined"
      ? COURSE_MODULES
      : [];

  const slides = Array.isArray(window.SLIDES)
    ? window.SLIDES
    : typeof SLIDES !== "undefined"
      ? SLIDES
      : [];

  if (!slides.length) {
    console.error("No slides found in slides.js");
    return;
  }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    viewport: document.getElementById("slideViewport"),
    progressFill: document.getElementById("progressFill"),
    progressTrack: document.querySelector(".progress-track"),
    headerModuleLabel: document.getElementById("headerModuleLabel"),
    currentSlideNum: document.getElementById("currentSlideNum"),
    totalSlidesNum: document.getElementById("totalSlidesNum"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    timelineDots: document.getElementById("timelineDots"),

    // Sidebar
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    sidebarNav: document.getElementById("sidebarNav"),
    sidebarMeta: document.getElementById("sidebarMeta"),
    sidebarSearch: document.getElementById("sidebarSearchInput"),
    menuToggleBtn: document.getElementById("menuToggleBtn"),
    sidebarCloseBtn: document.getElementById("sidebarCloseBtn"),

    // Notes
    notesPanel: document.getElementById("notesPanel"),
    notesToggleBtn: document.getElementById("notesToggleBtn"),
    notesCloseBtn: document.getElementById("notesCloseBtn"),
    notesSlideRef: document.getElementById("notesSlideRef"),
    notesDuration: document.getElementById("notesDuration"),
    notesBody: document.getElementById("notesBody"),

    // Timer
    timerDot: document.getElementById("timerDot"),
    timerDisplay: document.getElementById("sessionTimerDisplay"),
    timerToggleBtn: document.getElementById("timerToggleBtn"),
    timerResetBtn: document.getElementById("timerResetBtn"),

    // Fullscreen
    fullscreenBtn: document.getElementById("fullscreenBtn"),
    fsEnterIcon: document.getElementById("fsEnterIcon"),
    fsExitIcon: document.getElementById("fsExitIcon")
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    index: 0,
    isTransitioning: false,
    sidebarOpen: false,
    notesOpen: false,
    collapsedModules: new Set(),
    timerSeconds: 0,
    timerRunning: true,
    timerInterval: null
  };

  const moduleMap = new Map(modules.map((m) => [m.id, m]));

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const pad2 = (n) => String(n).padStart(2, "0");

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const stripHtml = (str) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = String(str ?? "");
    return tmp.textContent || tmp.innerText || "";
  };

  const formatTimer = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${pad2(hrs)}:${pad2(mins)}:${pad2(secs)}`;
  };

  /* ------------------------------------------------------------------------
     Built-in Vector Technical Diagrams (SVG) for Split Slides
     ------------------------------------------------------------------------ */
  const DIAGRAMS = {
    "video-basics": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Progressive vs Interlaced Scan">
        <defs>
          <linearGradient id="vbBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#2d8cf0"/>
            <stop offset="100%" stop-color="#6cb6ff"/>
          </linearGradient>
          <linearGradient id="vbRed" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#e04f3e"/>
            <stop offset="100%" stop-color="#ff8c7d"/>
          </linearGradient>
        </defs>
        <!-- Progressive Frame -->
        <rect x="20" y="34" width="190" height="132" rx="10" fill="#1b1c23" stroke="#2d8cf0" stroke-width="1.8"/>
        <text x="115" y="22" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" text-anchor="middle">PROGRESSIVE (1080p)</text>
        ${[0,1,2,3,4,5,6,7,8].map((i) => `<line x1="36" y1="${52 + i * 12}" x2="194" y2="${52 + i * 12}" stroke="url(#vbBlue)" stroke-width="3" stroke-linecap="round"/>`).join("")}
        <text x="115" y="188" fill="#d8dee9" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">Full Frame = 1/25s</text>
        <text x="115" y="206" fill="#2ec27e" font-family="Cairo, sans-serif" font-size="12" font-weight="700" text-anchor="middle">حركة نظيفة وواضحة</text>

        <!-- Interlaced Frame -->
        <rect x="250" y="34" width="190" height="132" rx="10" fill="#1b1c23" stroke="#e04f3e" stroke-width="1.8"/>
        <text x="345" y="22" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" text-anchor="middle">INTERLACED (1080i)</text>
        ${[0,2,4,6,8].map((i) => `<line x1="266" y1="${52 + i * 12}" x2="424" y2="${52 + i * 12}" stroke="url(#vbRed)" stroke-width="3" stroke-linecap="round"/>`).join("")}
        ${[1,3,5,7].map((i) => `<line x1="266" y1="${52 + i * 12}" x2="424" y2="${52 + i * 12}" stroke="#f5a623" stroke-width="3" stroke-dasharray="10 6" stroke-linecap="round"/>`).join("")}
        <text x="345" y="188" fill="#d8dee9" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">Odd Field + Even Field</text>
        <text x="345" y="206" fill="#ff9c90" font-family="Cairo, sans-serif" font-size="12" font-weight="700" text-anchor="middle">خطوط تمزق مع الحركة السريعة</text>

        <!-- Aspect ratio strip -->
        <g transform="translate(45, 228)">
          <rect x="0" y="6" width="96" height="40" rx="4" fill="#23252f" stroke="#7f8798" stroke-width="1.2"/>
          <text x="48" y="31" fill="#f5f6f8" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">2.39:1</text>
          <rect x="128" y="2" width="84" height="46" rx="4" fill="#23252f" stroke="#2d8cf0" stroke-width="1.4"/>
          <text x="170" y="30" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">16:9</text>
          <rect x="252" y="0" width="32" height="50" rx="4" fill="#23252f" stroke="#e04f3e" stroke-width="1.4"/>
          <text x="330" y="30" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">9:16 Reels</text>
        </g>
      </svg>
    `,

    "bitrate-pipe": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bitrate Data Pipe Diagram">
        <!-- Low Bitrate -->
        <text x="24" y="34" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">LOW BITRATE — 4 Mbps</text>
        <rect x="24" y="46" width="230" height="24" rx="12" fill="#241819" stroke="#e04f3e" stroke-width="1.5"/>
        <rect x="28" y="50" width="46" height="16" rx="8" fill="#e04f3e"/>
        <g transform="translate(274, 38)">
          ${[0,1,2,3].map((r) => [0,1,2,3].map((c) => {
            const shades = ["#2b1e20", "#4d2724", "#7a3029", "#3c2426"];
            return `<rect x="${c*38}" y="${r*12}" width="36" height="11" fill="${shades[(r+c)%4]}"/>`;
          }).join("")).join("")}
          <rect x="0" y="0" width="150" height="47" rx="4" fill="none" stroke="#e04f3e" stroke-width="1.2"/>
          <text x="75" y="64" fill="#ff9c90" font-family="Cairo, sans-serif" font-size="11" font-weight="700" text-anchor="middle">Macroblocking وتشويه</text>
        </g>

        <!-- Medium Bitrate -->
        <text x="24" y="128" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#ffd07b" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">WEB 4K (VBR) — 45 Mbps</text>
        <rect x="24" y="140" width="230" height="24" rx="12" fill="#232018" stroke="#f5a623" stroke-width="1.5"/>
        <rect x="28" y="144" width="136" height="16" rx="8" fill="#f5a623"/>
        <g transform="translate(274, 132)">
          <defs>
            <linearGradient id="brMed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#3c4c63"/>
              <stop offset="50%" stop-color="#2c3340"/>
              <stop offset="100%" stop-color="#5d4232"/>
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="150" height="47" rx="4" fill="url(#brMed)" stroke="#f5a623" stroke-width="1.2"/>
          <text x="75" y="64" fill="#ffd07b" font-family="Cairo, sans-serif" font-size="11" font-weight="700" text-anchor="middle">ممتاز للنشر (YouTube)</text>
        </g>

        <!-- High Bitrate Master -->
        <text x="24" y="218" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#7ee3b3" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">PRORES 422 HQ — 220+ Mbps</text>
        <rect x="24" y="230" width="230" height="24" rx="12" fill="#172420" stroke="#2ec27e" stroke-width="1.5"/>
        <rect x="28" y="234" width="222" height="16" rx="8" fill="#2ec27e"/>
        <g transform="translate(274, 222)">
          <defs>
            <linearGradient id="brHi" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#2d8cf0"/>
              <stop offset="55%" stop-color="#2ec27e"/>
              <stop offset="100%" stop-color="#e04f3e"/>
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="150" height="47" rx="4" fill="url(#brHi)" stroke="#2ec27e" stroke-width="1.2" opacity="0.85"/>
          <text x="75" y="28" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">CLEAN DETAIL</text>
        </g>

        <!-- Unit callout -->
        <text x="140" y="274" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">100 Mbps ÷ 8 = 12.5 MB/s</text>
      </svg>
    `,

    "chroma-subsampling": () => {
      const renderBlock = (x, y, label, desc, samples) => `
        <g transform="translate(${x}, ${y})">
          <text x="0" y="0" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#f5f6f8" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700">${label}</text>
          <text x="412" y="0" text-anchor="end" style="direction:rtl;unicode-bidi:isolate;" fill="#8bc6ff" font-family="Cairo, sans-serif" font-size="12" font-weight="600">${desc}</text>
          <!-- 4x2 grid -->
          ${samples.map((row, r) => row.map((color, c) => `
            <rect x="${c * 52}" y="${12 + r * 28}" width="46" height="23" rx="5" fill="${color}" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
          `).join("")).join("")}
          <!-- Luma badge -->
          <rect x="232" y="16" width="180" height="44" rx="7" fill="#1d1e26" stroke="rgba(255,255,255,0.12)"/>
          <text x="322" y="34" fill="#b6bcc8" font-family="JetBrains Mono, monospace" font-size="10.5" text-anchor="middle">LUMA (Y): 8 / 8 PIXELS</text>
          <text x="322" y="50" fill="#f5f6f8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">${label === "4:4:4" ? "CHROMA: 8 SAMPLES (100%)" : label === "4:2:2" ? "CHROMA: 4 SAMPLES (50%)" : "CHROMA: 2 SAMPLES (25%)"}</text>
        </g>
      `;
      return `
        <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chroma Subsampling 4:4:4 vs 4:2:2 vs 4:2:0">
          ${renderBlock(24, 24, "4:4:4", "كامل التفاصيل (VFX / Cinema)", [
            ["#e04f3e", "#f5a623", "#2ec27e", "#2d8cf0"],
            ["#9b59b6", "#e67e22", "#1abc9c", "#3498db"]
          ])}
          ${renderBlock(24, 114, "4:2:2", "معيار الاستوديو والكروما (ProRes)", [
            ["#e04f3e", "#e04f3e", "#2d8cf0", "#2d8cf0"],
            ["#2ec27e", "#2ec27e", "#f5a623", "#f5a623"]
          ])}
          ${renderBlock(24, 204, "4:2:0", "معيار الويب والبث (H.264 / HEVC)", [
            ["#e04f3e", "#e04f3e", "#2d8cf0", "#2d8cf0"],
            ["#e04f3e", "#e04f3e", "#2d8cf0", "#2d8cf0"]
          ])}
        </svg>
      `;
    },

    "dynamic-range": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rec.709 vs Log Curve">
        <!-- Grid -->
        <rect x="52" y="24" width="380" height="206" rx="8" fill="#181920" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"/>
        ${[1,2,3,4].map((i) => `<line x1="52" y1="${24 + i * 41.2}" x2="432" y2="${24 + i * 41.2}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 4"/>`).join("")}
        ${[1,2,3,4].map((i) => `<line x1="${52 + i * 76}" y1="24" x2="${52 + i * 76}" y2="230" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 4"/>`).join("")}

        <!-- Linear Line -->
        <line x1="52" y1="230" x2="432" y2="24" stroke="#7f8798" stroke-width="1.5" stroke-dasharray="6 5"/>
        <!-- Rec.709 S-Curve -->
        <path d="M 52 228 C 140 226, 175 180, 238 118 C 300 58, 345 30, 432 26" fill="none" stroke="#2d8cf0" stroke-width="3"/>
        <!-- Log Curve -->
        <path d="M 52 214 C 110 130, 200 76, 432 48" fill="none" stroke="#e04f3e" stroke-width="3.2"/>

        <!-- Labels -->
        <text x="44" y="34" text-anchor="end" style="direction:ltr;unicode-bidi:isolate;" fill="#b6bcc8" font-family="JetBrains Mono, monospace" font-size="10">1023</text>
        <text x="44" y="130" text-anchor="end" style="direction:ltr;unicode-bidi:isolate;" fill="#b6bcc8" font-family="JetBrains Mono, monospace" font-size="10">512</text>
        <text x="44" y="232" text-anchor="end" style="direction:ltr;unicode-bidi:isolate;" fill="#b6bcc8" font-family="JetBrains Mono, monospace" font-size="10">0</text>
        <text x="242" y="252" fill="#b6bcc8" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">SCENE EXPOSURE (STOPS)</text>

        <!-- Legend -->
        <g transform="translate(76, 260)">
          <line x1="0" y1="4" x2="22" y2="4" stroke="#e04f3e" stroke-width="3"/>
          <text x="28" y="8" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="11">Log (12-15 Stops)</text>
          <line x1="168" y1="4" x2="190" y2="4" stroke="#2d8cf0" stroke-width="3"/>
          <text x="196" y="8" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="11">Rec.709</text>
          <line x1="274" y1="4" x2="296" y2="4" stroke="#7f8798" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="302" y="8" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#b6bcc8" font-family="JetBrains Mono, monospace" font-size="11">RAW Linear</text>
        </g>
      </svg>
    `,

    "audio-wave": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Audio Waveform and dBFS levels">
        <rect x="24" y="28" width="412" height="196" rx="10" fill="#181920" stroke="rgba(255,255,255,0.14)"/>
        <!-- Reference horizontal lines -->
        <line x1="24" y1="54" x2="436" y2="54" stroke="#e04f3e" stroke-width="1.2" stroke-dasharray="6 4"/>
        <text x="428" y="48" text-anchor="end" style="direction:ltr;unicode-bidi:isolate;" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="10">0 dBFS CLIPPING LIMIT</text>

        <line x1="24" y1="90" x2="436" y2="90" stroke="#2ec27e" stroke-width="1" stroke-dasharray="4 4"/>
        <text x="428" y="84" text-anchor="end" style="direction:ltr;unicode-bidi:isolate;" fill="#7ee3b3" font-family="JetBrains Mono, monospace" font-size="10">-6 dB DIALOGUE PEAK</text>

        <line x1="24" y1="126" x2="436" y2="126" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
        <line x1="24" y1="168" x2="436" y2="168" stroke="#2d8cf0" stroke-width="1" stroke-dasharray="4 4"/>
        <text x="428" y="182" text-anchor="end" style="direction:ltr;unicode-bidi:isolate;" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="10">-18 to -24 dB MUSIC BED</text>

        <!-- Waveform bars -->
        ${Array.from({ length: 46 }).map((_, i) => {
          const amp = [12,24,42,58,36,68,52,20,16,38,62,70,48,30,14,18,50,64,46,28,16,12,34,60,72,56,42,24,14,18,48,66,58,38,22,12,28,54,62,44,30,18,10,14,22,10][i];
          const x = 36 + i * 8.5;
          const color = amp > 68 ? "#e04f3e" : amp > 50 ? "#f5a623" : "#2d8cf0";
          return `<rect x="${x}" y="${126 - amp / 2}" width="4.5" height="${amp}" rx="2" fill="${color}" opacity="0.92"/>`;
        }).join("")}

        <!-- Bottom spec badges -->
        <g transform="translate(24, 240)">
          <rect x="0" y="0" width="128" height="30" rx="6" fill="#23252f" stroke="#2d8cf0" stroke-width="1"/>
          <text x="64" y="19" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">48 kHz Video</text>

          <rect x="142" y="0" width="128" height="30" rx="6" fill="#23252f" stroke="#e04f3e" stroke-width="1"/>
          <text x="206" y="19" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">24-bit / 32-bit</text>

          <rect x="284" y="0" width="128" height="30" rx="6" fill="#23252f" stroke="#2ec27e" stroke-width="1"/>
          <text x="348" y="19" fill="#7ee3b3" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">-14 LUFS Web</text>
        </g>
      </svg>
    `,

    "project-bins": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DaVinci Resolve Bin Structure">
        <rect x="24" y="16" width="412" height="248" rx="10" fill="#181920" stroke="rgba(255,255,255,0.14)"/>
        <rect x="24" y="16" width="412" height="30" rx="10" fill="#22232c"/>
        <text x="42" y="36" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#f5f6f8" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">MASTER_PROJECT_TEMPLATE</text>
        ${[
          { y: 62, label: "01_FOOTAGE", sub: "CAM_A / CAM_B / DRONE", color: "#2d8cf0" },
          { y: 98, label: "02_AUDIO", sub: "DIALOGUE / SFX / MUSIC", color: "#2ec27e" },
          { y: 134, label: "03_GFX_LOGOS", sub: "TITLES / LUTS / OVERLAYS", color: "#f5a623" },
          { y: 170, label: "04_TIMELINES", sub: "v01_ROUGH • v02_LOCK • FINAL", color: "#e04f3e" },
          { y: 206, label: "05_POWER_BINS", sub: "GLOBAL REUSABLE ASSETS", color: "#b78cff" }
        ].map((item) => `
          <g transform="translate(46, ${item.y})">
            <rect x="0" y="0" width="368" height="28" rx="6" fill="#20212a" stroke="rgba(255,255,255,0.08)"/>
            <rect x="0" y="0" width="5" height="28" rx="2" fill="${item.color}"/>
            <text x="16" y="18" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#f5f6f8" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">${item.label}</text>
            <text x="356" y="18" text-anchor="end" style="direction:ltr;unicode-bidi:isolate;" fill="#8e96a7" font-family="JetBrains Mono, monospace" font-size="10">${item.sub}</text>
          </g>
        `).join("")}
        <text x="230" y="252" text-anchor="middle" style="direction:ltr;unicode-bidi:isolate;" fill="#2ec27e" font-family="JetBrains Mono, monospace" font-size="10.5">● LIVE SAVE + 10-MIN BACKUP ENABLED</text>
      </svg>
    `,

    "trim-modes": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline Trim Modes">
        ${[
          { y: 20, title: "RIPPLE EDIT", note: "يغيّر الطول ويسحب باقي الـ Timeline", color: "#e04f3e", a: [30, 140], b: [176, 120], arrow: "⇄" },
          { y: 84, title: "ROLL EDIT", note: "يحرك الـ Cut — الطول الكلي ثابت", color: "#2d8cf0", a: [30, 165], b: [201, 130], arrow: "◄►" },
          { y: 148, title: "SLIP EDIT", note: "يغيّر محتوى الـ Clip الداخلي فقط", color: "#f5a623", a: [30, 110], b: [146, 185], arrow: "↔" },
          { y: 212, title: "SLIDE EDIT", note: "يزيح الـ Clip بين اللقطتين المجاورتين", color: "#2ec27e", a: [30, 120], b: [156, 175], arrow: "⇆" }
        ].map((row) => `
          <g transform="translate(0, ${row.y})">
            <text x="30" y="16" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="${row.color}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">${row.title}</text>
            <text x="430" y="16" text-anchor="end" style="direction:rtl;unicode-bidi:isolate;" fill="#b6bcc8" font-family="Cairo, sans-serif" font-size="11">${row.note}</text>
            <rect x="${row.a[0]}" y="24" width="${row.a[1]}" height="30" rx="5" fill="#252734" stroke="${row.color}" stroke-width="1.4"/>
            <rect x="${row.b[0]}" y="24" width="${row.b[1]}" height="30" rx="5" fill="#1d1e26" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"/>
            <rect x="${row.b[0] + row.b[1] + 6}" y="24" width="${Math.max(40, 424 - (row.b[0] + row.b[1]))}" height="30" rx="5" fill="#252734" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
            <circle cx="${row.a[0] + row.a[1] + 3}" cy="39" r="11" fill="${row.color}"/>
            <text x="${row.a[0] + row.a[1] + 3}" y="43" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">${row.arrow}</text>
          </g>
        `).join("")}
      </svg>
    `,

    "fusion-nodes": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fusion Node Graph Diagram">
        <!-- Connection Lines -->
        <path d="M 118 168 L 204 168" stroke="#f5a623" stroke-width="3"/>
        <path d="M 118 82 L 160 82" stroke="#2ec27e" stroke-width="3"/>
        <path d="M 244 82 L 244 148" stroke="#2ec27e" stroke-width="3"/>
        <path d="M 326 68 L 270 148" stroke="#2d8cf0" stroke-width="3" stroke-dasharray="5 3"/>
        <path d="M 284 168 L 352 168" stroke="#e04f3e" stroke-width="3"/>

        <!-- MediaIn -->
        <rect x="24" y="148" width="94" height="40" rx="7" fill="#22242e" stroke="#f5a623" stroke-width="1.8"/>
        <text x="71" y="173" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">MediaIn1</text>

        <!-- Text+ -->
        <rect x="24" y="62" width="94" height="40" rx="7" fill="#22242e" stroke="#2ec27e" stroke-width="1.8"/>
        <text x="71" y="87" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">Text+</text>

        <!-- Transform -->
        <rect x="160" y="62" width="94" height="40" rx="7" fill="#22242e" stroke="#2ec27e" stroke-width="1.8"/>
        <text x="207" y="87" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">Transform</text>

        <!-- Polygon Mask -->
        <rect x="308" y="34" width="124" height="40" rx="7" fill="#22242e" stroke="#2d8cf0" stroke-width="1.8"/>
        <text x="370" y="59" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">Polygon Mask</text>

        <!-- Merge -->
        <rect x="204" y="148" width="80" height="40" rx="7" fill="#2c2325" stroke="#e04f3e" stroke-width="2.2"/>
        <text x="244" y="173" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">Merge1</text>
        <!-- Triangles on Merge -->
        <polygon points="196,163 204,168 196,173" fill="#f5a623"/>
        <polygon points="239,140 244,148 249,140" fill="#2ec27e"/>
        <polygon points="266,140 272,148 276,140" fill="#2d8cf0"/>

        <!-- MediaOut -->
        <rect x="352" y="148" width="86" height="40" rx="7" fill="#2a1e1d" stroke="#e04f3e" stroke-width="1.8"/>
        <text x="395" y="173" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">MediaOut1</text>

        <!-- Legend -->
        <g transform="translate(46, 232)">
          <circle cx="0" cy="0" r="6" fill="#f5a623"/>
          <text x="12" y="4" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#ffd07b" font-family="JetBrains Mono, monospace" font-size="10.5">Background</text>
          <circle cx="122" cy="0" r="6" fill="#2ec27e"/>
          <text x="134" y="4" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#7ee3b3" font-family="JetBrains Mono, monospace" font-size="10.5">Foreground</text>
          <circle cx="246" cy="0" r="6" fill="#2d8cf0"/>
          <text x="258" y="4" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="10.5">Effect Mask</text>
        </g>
      </svg>
    `,

    "color-pipeline": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CST Sandwich Color Pipeline">
        <!-- Pipeline arrow -->
        <line x1="60" y1="126" x2="400" y2="126" stroke="rgba(255,255,255,0.22)" stroke-width="4"/>

        <!-- Node 1: Camera Input -->
        <rect x="20" y="92" width="110" height="68" rx="9" fill="#22242e" stroke="#f5a623" stroke-width="1.8"/>
        <text x="75" y="114" fill="#ffd07b" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" text-anchor="middle">01 • CST IN</text>
        <text x="75" y="132" fill="#fff" font-family="JetBrains Mono, monospace" font-size="10.5" text-anchor="middle">S-Log3 / C-Log</text>
        <text x="75" y="148" fill="#8e96a7" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="middle">→ DWG / Interm</text>

        <!-- Node 2: Grading Space -->
        <rect x="160" y="76" width="140" height="100" rx="12" fill="#1e2433" stroke="#2d8cf0" stroke-width="2.2"/>
        <text x="230" y="102" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" text-anchor="middle">02 • GRADE NODES</text>
        <text x="230" y="122" fill="#fff" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" text-anchor="middle">Correction &amp; Grading</text>
        <text x="230" y="140" fill="#b6bcc8" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="middle">Exp • WB • Look • Skin</text>
        <text x="230" y="158" fill="#2ec27e" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="middle">DaVinci Wide Gamut</text>

        <!-- Node 3: Output -->
        <rect x="330" y="92" width="110" height="68" rx="9" fill="#2b1f20" stroke="#e04f3e" stroke-width="1.8"/>
        <text x="385" y="114" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" text-anchor="middle">03 • CST OUT</text>
        <text x="385" y="132" fill="#fff" font-family="JetBrains Mono, monospace" font-size="10.5" text-anchor="middle">DWG / Interm</text>
        <text x="385" y="148" fill="#ff9c90" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="middle">→ Rec.709 (G2.4)</text>

        <text x="230" y="218" fill="#d8dee9" font-family="Cairo, sans-serif" font-size="12.5" font-weight="600" text-anchor="middle">لماذا نعمل داخل DWG؟ لتفادي فقدان تفاصيل الإضاءة واللون</text>
        <text x="230" y="238" fill="#7f8798" font-family="JetBrains Mono, monospace" font-size="10.5" text-anchor="middle">SCENE-REFERRED MATH • ZERO GAMUT CLIPPING</text>
      </svg>
    `,

    "deliver-pipeline": () => `
      <svg dir="ltr" direction="ltr" style="direction:ltr;unicode-bidi:isolate;" viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Deliver Page Multi-Output Queue">
        <!-- Source Timeline -->
        <rect x="22" y="98" width="128" height="84" rx="10" fill="#23252f" stroke="#2d8cf0" stroke-width="2"/>
        <text x="86" y="128" fill="#8bc6ff" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" text-anchor="middle">FINAL TIMELINE</text>
        <text x="86" y="148" fill="#fff" font-family="JetBrains Mono, monospace" font-size="11" text-anchor="middle">4K • 25fps</text>
        <text x="86" y="166" fill="#7ee3b3" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">48kHz / 24-bit</text>

        <!-- Branches -->
        <path d="M 150 140 C 195 140, 195 52, 236 52" fill="none" stroke="#2d8cf0" stroke-width="2.2"/>
        <path d="M 150 140 C 195 140, 195 112, 236 112" fill="none" stroke="#e04f3e" stroke-width="2.2"/>
        <path d="M 150 140 C 195 140, 195 172, 236 172" fill="none" stroke="#f5a623" stroke-width="2.2"/>
        <path d="M 150 140 C 195 140, 195 232, 236 232" fill="none" stroke="#2ec27e" stroke-width="2.2"/>

        ${[
          { y: 28, title: "MASTER ARCHIVE", spec: "MOV • ProRes 422 HQ • PCM", color: "#2d8cf0" },
          { y: 88, title: "YOUTUBE 4K", spec: "MP4 • H.264/265 • 50 Mbps", color: "#e04f3e" },
          { y: 148, title: "REELS / TIKTOK", spec: "9:16 • 1080×1920 • -14 LUFS", color: "#f5a623" },
          { y: 208, title: "TEXTLESS CLEAN", spec: "No Titles • Future Translation", color: "#2ec27e" }
        ].map((out) => `
          <g transform="translate(236, ${out.y})">
            <rect x="0" y="0" width="202" height="48" rx="8" fill="#1d1f27" stroke="${out.color}" stroke-width="1.6"/>
            <text x="14" y="20" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="${out.color}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${out.title}</text>
            <text x="14" y="37" text-anchor="start" style="direction:ltr;unicode-bidi:isolate;" fill="#d8dee9" font-family="JetBrains Mono, monospace" font-size="10">${out.spec}</text>
          </g>
        `).join("")}
      </svg>
    `
  };

  /* ------------------------------------------------------------------------
     Slide Template Renderers
     ------------------------------------------------------------------------ */
  const renderHead = (slide, mod) => `
    <header class="slide-head">
      <div class="slide-eyebrow-row">
        <span class="slide-eyebrow ${mod?.accent === "blue" ? "blue" : ""}">${slide.eyebrow || `الوحدة ${mod?.code || "01"} • ${mod?.title || ""}`}</span>
        ${slide.tagEn ? `<span class="slide-tag-en">${escapeHtml(slide.tagEn)}</span>` : ""}
      </div>
      <h1 class="slide-title">${slide.title || ""}</h1>
      ${slide.subtitle ? `<p class="slide-subtitle">${slide.subtitle}</p>` : ""}
    </header>
  `;

  const renderTakeaway = (slide, mod) => {
    if (!slide.takeaway) return "";
    const isRed = mod?.accent === "red";
    return `
      <div class="slide-takeaway ${isRed ? "red" : ""}">
        <span class="takeaway-label">الخلاصة العملية:</span>
        <span>${slide.takeaway}</span>
      </div>
    `;
  };

  const renderHero = (slide) => {
    const metaChips = (slide.meta || [])
      .map(
        (m) => `
          <div class="hero-meta-chip">
            <span class="chip-k">${escapeHtml(m.key)}:</span>
            <span>${m.value}</span>
          </div>
        `
      )
      .join("");

    const pills = (slide.topicPills || [])
      .map((p) => `<span class="hero-topic-pill">${escapeHtml(p)}</span>`)
      .join("");

    return `
      <div class="hero-inner">
        <div class="hero-copy">
          ${slide.badge ? `<div class="hero-badge"><span class="pulse-dot"></span><span>${escapeHtml(slide.badge)}</span></div>` : ""}
          <h1 class="hero-title">${slide.title || ""}</h1>
          ${slide.enTitle ? `<div class="hero-en-title">${escapeHtml(slide.enTitle)}</div>` : ""}
          ${slide.subtitle ? `<p class="hero-subtitle">${slide.subtitle}</p>` : ""}
          ${metaChips ? `<div class="hero-meta-row">${metaChips}</div>` : ""}
        </div>
        <div class="hero-visual">
          <div class="hero-module-num">
            <div class="hero-module-num-inner">
              <span class="hero-big-code">${escapeHtml(slide.heroCode || "01")}</span>
              <span class="hero-big-label">${escapeHtml(slide.heroCodeLabel || "MODULE")}</span>
            </div>
          </div>
          ${pills ? `<div class="hero-topics-preview">${pills}</div>` : ""}
        </div>
      </div>
    `;
  };

  const renderSplit = (slide, mod) => {
    const bulletsHtml = (slide.bullets || [])
      .map(
        (b, idx) => `
          <li class="bullet-item">
            <span class="bullet-marker">${pad2(idx + 1)}</span>
            <div class="bullet-text">
              <strong>${b.title || ""}</strong>
              <span>${b.body || ""}</span>
            </div>
          </li>
        `
      )
      .join("");

    let visualBody = "";
    if (slide.image) {
      visualBody = `<img src="${escapeHtml(slide.image)}" alt="${escapeHtml(stripHtml(slide.title))}" />`;
    } else if (slide.diagram && typeof DIAGRAMS[slide.diagram] === "function") {
      visualBody = DIAGRAMS[slide.diagram]();
    } else {
      visualBody = `
        <div class="visual-placeholder">
          <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.6">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <strong>${escapeHtml(slide.placeholderLabel || "مساحة مخصصة لصورة أو مخطط توضيحي")}</strong>
          <span style="font-size:0.8rem;">أضف خاصية <code class="tech">image</code> أو <code class="tech">diagram</code> داخل <code class="tech">slides.js</code></span>
        </div>
      `;
    }

    return `
      ${renderHead(slide, mod)}
      <div class="split-grid">
        <div class="split-content">
          <ul class="bullet-list">${bulletsHtml}</ul>
        </div>
        <figure class="split-visual">
          <div class="visual-bar">
            <span class="visual-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="visual-title">${escapeHtml(slide.visualTitle || "DIAGRAM // VIEWER")}</span>
          </div>
          <div class="visual-canvas">${visualBody}</div>
          ${slide.visualCaption ? `<figcaption class="visual-caption">${escapeHtml(slide.visualCaption)}</figcaption>` : ""}
        </figure>
      </div>
      ${renderTakeaway(slide, mod)}
    `;
  };

  const renderComparisonColumn = (col) => {
    if (!col) return "";
    const toneClass = col.tone ? `tone-${col.tone}` : "";
    const specs = (col.specs || []).map((s) => `<span class="spec-pill">${escapeHtml(s)}</span>`).join("");
    const items = (col.items || []).map((it) => `<li><span>${it}</span></li>`).join("");

    return `
      <article class="cmp-card ${toneClass}">
        <div class="cmp-card-head">
          <div>
            <h2 class="cmp-title">${col.title || ""}</h2>
            ${col.subtitle ? `<span class="cmp-subtitle">${escapeHtml(col.subtitle)}</span>` : ""}
          </div>
          ${col.badge ? `<span class="cmp-badge">${escapeHtml(col.badge)}</span>` : ""}
        </div>
        ${specs ? `<div class="cmp-specs">${specs}</div>` : ""}
        <ul class="cmp-list">${items}</ul>
        ${col.bestFor ? `<div class="cmp-best-for"><strong>الأفضل لـ:</strong> ${col.bestFor}</div>` : ""}
      </article>
    `;
  };

  const renderComparison = (slide, mod) => `
    ${renderHead(slide, mod)}
    <div class="comparison-grid">
      ${renderComparisonColumn(slide.left)}
      <div class="cmp-vs" aria-hidden="true">${escapeHtml(slide.vsLabel || "VS")}</div>
      ${renderComparisonColumn(slide.right)}
    </div>
    ${renderTakeaway(slide, mod)}
  `;

  const renderGrid = (slide, mod) => {
    const cards = slide.cards || [];
    const cols = slide.columns || (cards.length <= 3 ? 3 : 4);
    const cardsHtml = cards
      .map((c, idx) => {
        const tone = c.tone ? `tone-${c.tone}` : "";
        const specs = (c.specs || [])
          .map(
            (kv) => `
              <div class="spec-kv">
                <span class="k">${escapeHtml(kv.k)}</span>
                <span class="v">${escapeHtml(kv.v)}</span>
              </div>
            `
          )
          .join("");

        return `
          <article class="spec-card ${tone}">
            <div class="spec-card-top">
              ${c.tag ? `<span class="spec-tag">${escapeHtml(c.tag)}</span>` : `<span></span>`}
              <span class="spec-index">${pad2(idx + 1)}</span>
            </div>
            ${c.metric ? `<div class="spec-metric">${escapeHtml(c.metric)}</div>` : ""}
            <h2 class="spec-title">${c.title || ""}</h2>
            <p class="spec-desc">${c.desc || ""}</p>
            ${specs ? `<div class="spec-meta-list">${specs}</div>` : ""}
          </article>
        `;
      })
      .join("");

    return `
      ${renderHead(slide, mod)}
      <div class="spec-grid cols-${cols === 3 ? 3 : 4}">${cardsHtml}</div>
      ${renderTakeaway(slide, mod)}
    `;
  };

  const buildSlideElement = (slide, idx) => {
    const mod = moduleMap.get(slide.module);
    const el = document.createElement("section");
    el.className = `slide slide--${slide.layout || "split"}`;
    el.setAttribute("role", "group");
    el.setAttribute("aria-roledescription", "slide");
    el.setAttribute("aria-label", `شريحة ${idx + 1} من ${slides.length}`);
    el.dataset.index = String(idx);

    switch (slide.layout) {
      case "hero":
        el.innerHTML = renderHero(slide, mod);
        break;
      case "comparison":
        el.innerHTML = renderComparison(slide, mod);
        break;
      case "grid":
        el.innerHTML = renderGrid(slide, mod);
        break;
      case "split":
      default:
        el.innerHTML = renderSplit(slide, mod);
        break;
    }
    return el;
  };

  /* ------------------------------------------------------------------------
     Render Slide with Smooth Directional Transition
     ------------------------------------------------------------------------ */
  const renderSlide = (newIndex, direction = "next", immediate = false) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, newIndex));
    if (!immediate && clamped === state.index && dom.viewport.children.length > 0) {
      return;
    }

    const oldSlideEl = dom.viewport.querySelector(".slide.is-active");
    const nextSlideEl = buildSlideElement(slides[clamped], clamped);

    if (immediate || !oldSlideEl) {
      dom.viewport.innerHTML = "";
      nextSlideEl.classList.add("is-active");
      dom.viewport.appendChild(nextSlideEl);
    } else {
      const enterClass = direction === "prev" ? "enter-prev" : "enter-next";
      const exitClass = direction === "prev" ? "exit-prev" : "exit-next";

      nextSlideEl.classList.add(enterClass);
      dom.viewport.appendChild(nextSlideEl);

      // Force reflow before triggering transition
      void nextSlideEl.offsetWidth;

      oldSlideEl.classList.remove("is-active");
      oldSlideEl.classList.add(exitClass);
      nextSlideEl.classList.remove(enterClass);
      nextSlideEl.classList.add("is-active");

      const cleanup = () => {
        if (oldSlideEl.parentNode) oldSlideEl.remove();
      };
      setTimeout(cleanup, 460);
    }

    state.index = clamped;
    updateChrome();
    updateHash();
  };

  const goTo = (index) => {
    if (index === state.index) return;
    const dir = index > state.index ? "next" : "prev";
    renderSlide(index, dir);
  };

  const nextSlide = () => {
    if (state.index < slides.length - 1) {
      renderSlide(state.index + 1, "next");
    }
  };

  const prevSlide = () => {
    if (state.index > 0) {
      renderSlide(state.index - 1, "prev");
    }
  };

  /* ------------------------------------------------------------------------
     HUD, Progress, Module Dots & Speaker Notes
     ------------------------------------------------------------------------ */
  const updateChrome = () => {
    const current = slides[state.index];
    const mod = moduleMap.get(current.module);
    const total = slides.length;
    const pct = total > 1 ? ((state.index + 1) / total) * 100 : 100;

    // Progress bar & ARIA
    dom.progressFill.style.width = `${pct.toFixed(2)}%`;
    dom.progressTrack.setAttribute("aria-valuenow", String(Math.round(pct)));

    // Slide counter
    dom.currentSlideNum.textContent = pad2(state.index + 1);
    dom.totalSlidesNum.textContent = pad2(total);

    // Header module pill
    if (mod) {
      dom.headerModuleLabel.textContent = `الوحدة ${mod.code} • ${mod.title}`;
    }

    // Buttons state
    dom.prevBtn.disabled = state.index === 0;
    dom.nextBtn.disabled = state.index === total - 1;

    // Active module timeline dots
    renderModuleDots(current.module);

    // Sidebar active highlight
    dom.sidebarNav.querySelectorAll(".sidebar-slide-btn").forEach((btn) => {
      const isActive = Number(btn.dataset.index) === state.index;
      btn.classList.toggle("is-active", isActive);
      if (isActive && state.sidebarOpen) {
        btn.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });

    // Speaker notes
    updateNotesPanel(current);
  };

  const renderModuleDots = (moduleId) => {
    const moduleSlideIndices = slides
      .map((s, idx) => (s.module === moduleId ? idx : -1))
      .filter((i) => i !== -1);

    dom.timelineDots.innerHTML = moduleSlideIndices
      .map((idx) => {
        const cls = idx === state.index ? "is-active" : idx < state.index ? "is-done" : "";
        const label = escapeHtml(slides[idx].navTitle || stripHtml(slides[idx].title));
        return `<button type="button" class="t-dot ${cls}" data-goto="${idx}" title="${pad2(idx + 1)} — ${label}" aria-label="الانتقال إلى الشريحة ${idx + 1}"></button>`;
      })
      .join("");
  };

  const updateNotesPanel = (slide) => {
    const notes = slide.notes || {};
    dom.notesSlideRef.textContent = `الشريحة ${pad2(state.index + 1)} • ${slide.navTitle || stripHtml(slide.title)}`;
    dom.notesDuration.textContent = notes.duration ? `~${notes.duration}` : "";

    const points = Array.isArray(notes.points) ? notes.points : [];
    const listHtml = points.length
      ? `<ul class="notes-list">${points.map((p) => `<li><span>${p}</span></li>`).join("")}</ul>`
      : `<p style="color:var(--text-muted)">لا توجد ملاحظات مسجلة لهذه الشريحة بعد. أضف كائن <code class="tech">notes</code> داخل <code class="tech">slides.js</code>.</p>`;

    const tipHtml = notes.tip ? `<div class="notes-tip"><strong>نصيحة عملية للمحاضر:</strong> ${notes.tip}</div>` : "";
    dom.notesBody.innerHTML = listHtml + tipHtml;
  };

  /* ------------------------------------------------------------------------
     Sidebar Navigation Menu (Grouped by 6 Modules + Search)
     ------------------------------------------------------------------------ */
  const renderSidebar = (query = "") => {
    const q = query.trim().toLowerCase();
    dom.sidebarMeta.textContent = `${modules.length} وحدات • ${slides.length} شريحة`;

    const groupsHtml = modules
      .map((mod) => {
        const modSlides = slides
          .map((s, idx) => ({ s, idx }))
          .filter(({ s }) => {
            if (s.module !== mod.id) return false;
            if (!q) return true;
            const hay = `${s.navTitle || ""} ${stripHtml(s.title)} ${s.tagEn || ""} ${stripHtml(s.subtitle || "")}`.toLowerCase();
            return hay.includes(q);
          });

        if (!modSlides.length) return "";

        const collapsed = !q && state.collapsedModules.has(mod.id);
        const itemsHtml = modSlides
          .map(
            ({ s, idx }) => `
              <button type="button" class="sidebar-slide-btn ${idx === state.index ? "is-active" : ""}" data-index="${idx}">
                <span class="sidebar-slide-idx">${pad2(idx + 1)}</span>
                <span class="sidebar-slide-title">${escapeHtml(s.navTitle || stripHtml(s.title))}</span>
                <span class="sidebar-slide-layout">${escapeHtml(s.layout || "split")}</span>
              </button>
            `
          )
          .join("");

        return `
          <div class="module-group ${collapsed ? "is-collapsed" : ""}" data-module-id="${mod.id}">
            <button type="button" class="module-group-toggle" data-toggle-module="${mod.id}">
              <span class="module-group-info">
                <span class="module-num-badge">${escapeHtml(mod.code)}</span>
                <span class="module-group-title">${escapeHtml(mod.title)}</span>
              </span>
              <span class="module-count">${modSlides.length}</span>
            </button>
            <div class="module-slides-list">${itemsHtml}</div>
          </div>
        `;
      })
      .join("");

    dom.sidebarNav.innerHTML = groupsHtml || `<div class="sidebar-empty">لا توجد شرائح مطابقة لبحثك.</div>`;
  };

  const setSidebarOpen = (open) => {
    state.sidebarOpen = open;
    dom.sidebar.classList.toggle("is-open", open);
    dom.sidebarBackdrop.classList.toggle("is-open", open);
    dom.sidebar.setAttribute("aria-hidden", String(!open));
    dom.menuToggleBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      const activeBtn = dom.sidebarNav.querySelector(".sidebar-slide-btn.is-active");
      if (activeBtn) activeBtn.scrollIntoView({ block: "nearest" });
    }
  };

  const setNotesOpen = (open) => {
    state.notesOpen = open;
    dom.notesPanel.classList.toggle("is-open", open);
    dom.notesPanel.setAttribute("aria-hidden", String(!open));
    dom.notesToggleBtn.setAttribute("aria-expanded", String(open));
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen unavailable:", err);
    }
  };

  const syncFullscreenIcons = () => {
    const isFs = Boolean(document.fullscreenElement);
    dom.fsEnterIcon.hidden = isFs;
    dom.fsExitIcon.hidden = !isFs;
    dom.fullscreenBtn.classList.toggle("is-active", isFs);
  };

  /* ------------------------------------------------------------------------
     Session Timer inside Presenter Notes
     ------------------------------------------------------------------------ */
  const startTimerLoop = () => {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (!state.timerRunning) return;
      state.timerSeconds += 1;
      dom.timerDisplay.textContent = formatTimer(state.timerSeconds);
    }, 1000);
  };

  /* ------------------------------------------------------------------------
     URL Hash Sync
     ------------------------------------------------------------------------ */
  const readInitialHash = () => {
    const match = window.location.hash.match(/^#slide-(\d+)$/i);
    if (!match) return 0;
    const num = Number(match[1]);
    if (Number.isFinite(num) && num >= 1 && num <= slides.length) {
      return num - 1;
    }
    return 0;
  };

  const updateHash = () => {
    const target = `#slide-${state.index + 1}`;
    if (window.location.hash !== target) {
      history.replaceState(null, "", target);
    }
  };

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  const bindEvents = () => {
    // Prev / Next buttons
    dom.prevBtn.addEventListener("click", prevSlide);
    dom.nextBtn.addEventListener("click", nextSlide);

    // Quick timeline dots
    dom.timelineDots.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-goto]");
      if (dot) goTo(Number(dot.dataset.goto));
    });

    // Sidebar toggle & search
    dom.menuToggleBtn.addEventListener("click", () => setSidebarOpen(!state.sidebarOpen));
    dom.sidebarCloseBtn.addEventListener("click", () => setSidebarOpen(false));
    dom.sidebarBackdrop.addEventListener("click", () => setSidebarOpen(false));

    dom.sidebarSearch.addEventListener("input", (e) => {
      renderSidebar(e.target.value);
    });

    dom.sidebarNav.addEventListener("click", (e) => {
      const toggle = e.target.closest("[data-toggle-module]");
      if (toggle) {
        const modId = Number(toggle.dataset.toggleModule);
        if (state.collapsedModules.has(modId)) {
          state.collapsedModules.delete(modId);
        } else {
          state.collapsedModules.add(modId);
        }
        const group = toggle.closest(".module-group");
        if (group) group.classList.toggle("is-collapsed", state.collapsedModules.has(modId));
        return;
      }

      const slideBtn = e.target.closest(".sidebar-slide-btn");
      if (slideBtn) {
        goTo(Number(slideBtn.dataset.index));
        setSidebarOpen(false);
      }
    });

    // Notes panel
    dom.notesToggleBtn.addEventListener("click", () => setNotesOpen(!state.notesOpen));
    dom.notesCloseBtn.addEventListener("click", () => setNotesOpen(false));

    // Timer controls
    dom.timerToggleBtn.addEventListener("click", () => {
      state.timerRunning = !state.timerRunning;
      dom.timerToggleBtn.textContent = state.timerRunning ? "❚❚" : "▶";
      dom.timerDot.classList.toggle("is-paused", !state.timerRunning);
    });

    dom.timerResetBtn.addEventListener("click", () => {
      state.timerSeconds = 0;
      dom.timerDisplay.textContent = formatTimer(0);
    });

    // Fullscreen
    dom.fullscreenBtn.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", syncFullscreenIcons);

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable) {
        if (e.key === "Escape") {
          e.target.blur();
          if (state.sidebarOpen) setSidebarOpen(false);
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key;
      const lower = key.toLowerCase();

      switch (key) {
        case "ArrowLeft":
          e.preventDefault();
          nextSlide(); // RTL forward
          break;
        case "ArrowRight":
          e.preventDefault();
          prevSlide(); // RTL backward
          break;
        case " ":
        case "PageDown":
          e.preventDefault();
          if (e.shiftKey) prevSlide();
          else nextSlide();
          break;
        case "PageUp":
          e.preventDefault();
          prevSlide();
          break;
        case "Home":
          e.preventDefault();
          goTo(0);
          break;
        case "End":
          e.preventDefault();
          goTo(slides.length - 1);
          break;
        case "Escape":
          if (state.sidebarOpen) setSidebarOpen(false);
          else if (state.notesOpen) setNotesOpen(false);
          break;
        default:
          if (lower === "m" || key === "ة") {
            e.preventDefault();
            setSidebarOpen(!state.sidebarOpen);
          } else if (lower === "n" || key === "ى") {
            e.preventDefault();
            setNotesOpen(!state.notesOpen);
          } else if (lower === "f" || key === "ب") {
            e.preventDefault();
            toggleFullscreen();
          }
          break;
      }
    });

    // Touch swipe support (RTL aware)
    let touchStartX = null;
    let touchStartY = null;
    dom.viewport.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    dom.viewport.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null || touchStartY === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;

        if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        // Swipe left-to-right moves forward in RTL, swipe right-to-left moves backward
        if (dx > 0) nextSlide();
        else prevSlide();
      },
      { passive: true }
    );
  };

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  const init = () => {
    state.index = readInitialHash();
    renderSidebar("");
    renderSlide(state.index, "next", true);
    bindEvents();
    startTimerLoop();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
