/* ============================================================
   app.js — 스타일 전환 + 요소 데모 동작 + 다국어(i18n)
   번역 텍스트는 js/i18n/<lang>.js 에 있고, 이 파일은 구조 데이터만 가진다.
   ============================================================ */

/* ---------- 유틸 ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ============================================================
   i18n 런타임
   ============================================================ */
const LANGS = {
  ko: "한국어", en: "English", ja: "日本語", de: "Deutsch",
  es: "Español", fr: "Français", pt: "Português", zh: "中文(简体)"
};
let LANG = "ko";

function locale() { return I18N[LANG] || I18N.ko; }
function t(key) {
  const l = locale();
  return (l.s && l.s[key] != null ? l.s[key] : I18N.ko.s[key]) ?? key;
}
/* 토큰 값이 속성 안에 들어가도 안전하게 큰따옴표만 이스케이프 */
function tAttr(key) { return t(key).replace(/"/g, "&quot;"); }
function fillTokens(html) { return html.replace(/\{t:([\w.]+)\}/g, (_, k) => tAttr(k)); }

function loadLocale(lang) {
  return new Promise(resolve => {
    if (I18N[lang]) return resolve();
    const sc = document.createElement("script");
    sc.src = `js/i18n/${lang}.js`;
    sc.onload = resolve;
    sc.onerror = resolve; /* 파일이 없으면 ko로 폴백 */
    document.head.appendChild(sc);
  });
}

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast-item";
  el.textContent = msg;
  $("#toasts").appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function copyText(text, label) {
  navigator.clipboard?.writeText(text)
    .then(() => toast(t("toast.copy").replace("{x}", label || text)))
    .catch(() => toast(t("toast.copyFail")));
}

/* ============================================================
   구조 데이터 (언어 무관: 영어 정식 명칭·이모지·색·배경 레시피)
   ============================================================ */
const THEME_BASE = {
  flat:      { en: "Flat / Minimal Design", emoji: "⬜" },
  glass:     { en: "Glassmorphism", emoji: "🪟" },
  neu:       { en: "Neumorphism", emoji: "🔘" },
  clay:      { en: "Claymorphism", emoji: "🧸" },
  material:  { en: "Material Design", emoji: "📄" },
  neon:      { en: "Neon / Cyberpunk", emoji: "🌆" },
  brutal:    { en: "Neubrutalism", emoji: "🧱" },
  darklux:   { en: "Dark Luxury", emoji: "🥃" },
  pastel:    { en: "Soft Pastel UI", emoji: "🍑" },
  corporate: { en: "Corporate Clean", emoji: "💼" },
  notion:    { en: "Notion-style / Friendly Docs", emoji: "📝" },
  pixel:     { en: "Retro Pixel / 8-bit", emoji: "👾" },
  aurora:    { en: "Aurora / Mesh Gradient", emoji: "🌌" },
  linear:    { en: "Linear-style", emoji: "🛸" },
  y2k:       { en: "Y2K Aesthetic", emoji: "💿" },
  vaporwave: { en: "Vaporwave / Synthwave", emoji: "🌴" },
  frutiger:  { en: "Frutiger Aero", emoji: "🫧" }
};
function themeInfo(key) {
  const cur = locale().themes || {};
  return { ...THEME_BASE[key], ...I18N.ko.themes[key], ...(cur[key] || {}) };
}
/* 현지 이름과 영문 정식 명칭이 같으면(주로 영어 로케일) 괄호 병기를 생략 */
function nameWithEn(name, en) { return name === en ? name : `${name} (${en})`; }
function fillPair(tpl, base, name, en) {
  if (name === en) tpl = tpl.replace(` ({${base}En})`, "").replace(`({${base}En})`, "").replace(`{${base}En}`, en);
  else tpl = tpl.replace(`{${base}En}`, en);
  return tpl.replace(`{${base}}`, name);
}

/* ---------- 스타일 사전 / 용어 사전 (구조) ---------- */
const STYLE_DICT_BASE = [
  { id: "darkmode", tier: "beginner", emoji: "🌑", en: "Dark Mode" },
  { id: "handdrawn", tier: "beginner", emoji: "✏️", en: "Hand-drawn / Doodle" },
  { id: "skeuo", tier: "mid", emoji: "🏺", en: "Skeuomorphism" },
  { id: "bento", tier: "mid", emoji: "🍱", en: "Bento Grid" },
  { id: "memphis", tier: "mid", emoji: "🎪", en: "Memphis Design" },
  { id: "swiss", tier: "mid", emoji: "🇨🇭", en: "Swiss / International Style" },
  { id: "corpmemphis", tier: "mid", emoji: "🧍", en: "Corporate Memphis / Alegria" },
  { id: "isometric", tier: "mid", emoji: "🏗️", en: "Isometric Design" },
  { id: "collage", tier: "mid", emoji: "📰", en: "Collage / Scrapbook" },
  { id: "popart", tier: "mid", emoji: "💥", en: "Pop Art / Comic" },
  { id: "bauhaus", tier: "mid", emoji: "🔺", en: "Bauhaus / Geometric" },
  { id: "artdeco", tier: "mid", emoji: "🥂", en: "Art Deco" },
  { id: "organic", tier: "mid", emoji: "🌿", en: "Organic / Earthy" },
  { id: "scrolly", tier: "senior", emoji: "📜", en: "Scrollytelling" },
  { id: "webgl", tier: "senior", emoji: "🧊", en: "3D / WebGL (Three.js, Spline)" },
  { id: "kinetic", tier: "senior", emoji: "🔠", en: "Kinetic Typography" },
  { id: "motionrich", tier: "senior", emoji: "🫀", en: "Motion-rich / Micro-interactions" },
  { id: "rawbrutal", tier: "senior", emoji: "🏚️", en: "Raw Brutalism" },
  { id: "maximal", tier: "senior", emoji: "🎠", en: "Maximalism" },
  { id: "acid", tier: "senior", emoji: "🧪", en: "Acid Graphics / Anti-design" },
  { id: "editorial", tier: "senior", emoji: "🗞️", en: "Editorial Design" },
  { id: "liquidglass", tier: "senior", emoji: "💧", en: "Liquid Glass" },
  { id: "fluent", tier: "senior", emoji: "🪩", en: "Fluent Design" },
  { id: "materialyou", tier: "senior", emoji: "🎨", en: "Material You (Dynamic Color)" }
];
const GLOSSARY_BASE = [
  { id: "whitespace", emoji: "🫧", en: "Whitespace" },
  { id: "typography", emoji: "🔤", en: "Typography" },
  { id: "palette", emoji: "🎨", en: "Color Palette" },
  { id: "elevation", emoji: "🌗", en: "Elevation / Shadow" },
  { id: "radius", emoji: "⭕", en: "Border Radius" },
  { id: "micro", emoji: "✨", en: "Micro-interaction" },
  { id: "responsive", emoji: "📱", en: "Responsive Design" },
  { id: "component", emoji: "🧩", en: "Component" },
  { id: "hero", emoji: "🖼️", en: "Hero Section" },
  { id: "a11y", emoji: "♿", en: "Accessibility (a11y)" },
  { id: "uxui", emoji: "🧭", en: "UX / UI" },
  { id: "cta", emoji: "🎯", en: "Call To Action" }
];
function dictEntry(group, id) {
  const cur = (locale()[group] || {})[id];
  return cur || I18N.ko[group][id];
}

/* ---------- 포인트 색 커스텀 ----------
   스타일별로 사용자가 고른 색을 <style> 태그로 주입한다.
   [data-theme] 선택자라서 페이지·칩·실험실 요소 전부에 적용됨. */
const THEME_ACCENTS = {
  flat: "#2563eb", glass: "#7dd3fc", neu: "#6d5dfc", clay: "#9b7bf7",
  material: "#6750a4", neon: "#00e5ff", brutal: "#ffd23f", darklux: "#d4af37",
  pastel: "#ef8fb4", corporate: "#0052cc", notion: "#2383e2", pixel: "#ffcd75",
  aurora: "#7c5cff", linear: "#828fff", y2k: "#ff4fd8", vaporwave: "#01f9f4",
  frutiger: "#1f9be0"
};
let customAccents = {};
try { customAccents = JSON.parse(localStorage.getItem("ui-dogam-accents") || "{}") || {}; } catch (e) {}
let customBgs = {};
try { customBgs = JSON.parse(localStorage.getItem("ui-dogam-bgs") || "{}") || {}; } catch (e) {}
const urlAccent = new URLSearchParams(location.search).get("accent");

const accentStyleTag = document.createElement("style");
document.head.appendChild(accentStyleTag);

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function rgba(hex, a) { const { r, g, b } = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; }
function darken(hex, f) {
  const { r, g, b } = hexToRgb(hex);
  const m = v => Math.max(0, Math.round(v * (1 - f)));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}
function lighten(hex, f) {
  const { r, g, b } = hexToRgb(hex);
  const m = v => Math.min(255, Math.round(v + (255 - v) * f));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}

/* 스타일별 배경 레시피: 색이 몇 칸이고 어떻게 섞이는지.
   base = 헤더 색을 뽑아올 슬롯 번호. 라벨은 locale의 themes[key].bg */
const BG_DEFS = {
  flat:      { colors: ["#f6f7f9"], base: 0, build: c => c[0] },
  glass:     { colors: ["#a855f7", "#22d3ee", "#ec4899", "#131033"], base: 3,
    build: c => `radial-gradient(900px 600px at 12% -5%, ${rgba(c[0], .55)}, transparent 60%),radial-gradient(800px 600px at 88% 10%, ${rgba(c[1], .4)}, transparent 55%),radial-gradient(900px 700px at 50% 110%, ${rgba(c[2], .35)}, transparent 60%),${c[3]}` },
  neu:       { colors: ["#e3e8f0"], base: 0, build: c => c[0] },
  clay:      { colors: ["#fdf1f7", "#f0edff", "#e8f6ff"], base: 0,
    build: c => `linear-gradient(160deg, ${c[0]} 0%, ${c[1]} 55%, ${c[2]} 100%)` },
  material:  { colors: ["#fdf8fd"], base: 0, build: c => c[0] },
  neon:      { colors: ["#ff2ec4", "#060611"], base: 1,
    build: c => `linear-gradient(rgba(0,229,255,.045) 1px, transparent 1px),linear-gradient(90deg, rgba(0,229,255,.045) 1px, transparent 1px),radial-gradient(800px 500px at 80% -10%, ${rgba(c[0], .16)}, transparent 60%),${c[1]}` },
  brutal:    { colors: ["#f6efdf"], base: 0, build: c => c[0] },
  darklux:   { colors: ["#d4af37", "#0d0c09"], base: 1,
    build: c => `radial-gradient(900px 500px at 50% -10%, ${rgba(c[0], .08)}, transparent 60%), ${c[1]}` },
  pastel:    { colors: ["#fff5f7", "#f2fbf7", "#f3f4ff"], base: 0,
    build: c => `linear-gradient(150deg, ${c[0]} 0%, ${c[1]} 50%, ${c[2]} 100%)` },
  corporate: { colors: ["#f4f7fb"], base: 0, build: c => c[0] },
  notion:    { colors: ["#ffffff"], base: 0, build: c => c[0] },
  pixel:     { colors: ["#1a1c2c"], base: 0, build: c => c[0] },
  aurora:    { colors: ["#7dc8ff", "#ff96dc", "#96ffd2", "#f5f3ff"], base: 3,
    build: c => `radial-gradient(1000px 700px at 15% -10%, ${rgba(c[0], .5)}, transparent 60%),radial-gradient(900px 650px at 90% 5%, ${rgba(c[1], .45)}, transparent 55%),radial-gradient(1000px 800px at 50% 115%, ${rgba(c[2], .45)}, transparent 60%),${c[3]}` },
  linear:    { colors: ["#5e6ad2", "#08090c"], base: 1,
    build: c => `radial-gradient(700px 400px at 50% -10%, ${rgba(c[0], .28)}, transparent 65%), ${c[1]}` },
  y2k:       { colors: ["#dfe9f8", "#f3ddf3", "#d6e6ff"], base: 0,
    build: c => `linear-gradient(135deg, ${c[0]} 0%, ${c[1]} 45%, ${c[2]} 100%)` },
  vaporwave: { colors: ["#16043a", "#3c0d63", "#a3319f", "#ff8ad8"], base: 0,
    build: c => `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 45%, ${c[2]} 85%, ${c[3]} 130%)` },
  frutiger:  { colors: ["#6fc3f7", "#b8e6ff", "#d9f3e4", "#9fdc8f"], base: 0,
    build: c => `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 40%, ${c[2]} 75%, ${c[3]} 115%)` },
};

function accentCss(key, hex) {
  const { r, g, b } = hexToRgb(hex);
  const on = (.299 * r + .587 * g + .114 * b) > 150 ? "#15171c" : "#ffffff";
  return `[data-theme="${key}"]{--c-accent:${hex};--c-knob-accent:${hex};--c-progress:${hex};--c-focus:rgba(${r},${g},${b},.25);--c-on-accent:${on};--sh-btn:0 3px 12px rgba(${r},${g},${b},.35);}
[data-theme="${key}"] .btn-primary,[data-theme="${key}"] .badge-accent{background:var(--c-accent);}`;
}

function bgCss(key, colors) {
  const def = BG_DEFS[key];
  const base = colors[def.base];
  let vars = `--c-bg:${def.build(colors)};--c-header:${rgba(base, .85)};`;
  if (key === "neu") {
    /* 뉴모피즘은 배경색으로 그림자·표면까지 다시 계산해야 입체감이 유지됨 */
    const d = darken(base, .18);
    vars += `--c-surface:${base};--c-input:${base};--c-popover:${base};--c-demo:transparent;` +
      `--c-surface2:${darken(base, .04)};--c-track:${darken(base, .1)};--c-card-img:${darken(base, .06)};` +
      `--sh-sm:5px 5px 10px ${d}, -5px -5px 10px #ffffff;--sh-md:8px 8px 16px ${d}, -8px -8px 16px #ffffff;` +
      `--sh-lg:12px 12px 24px ${d}, -12px -12px 24px #ffffff;--sh-btn:5px 5px 10px ${d}, -5px -5px 10px #ffffff;` +
      `--sh-inset:inset 3px 3px 7px ${d}, inset -3px -3px 7px #ffffff;`;
  }
  return `[data-theme="${key}"]{${vars}}`;
}

/* 색상 독의 뉴모피즘 톤: 현재 테마의 바탕색에서 배경·이중그림자·글자색을 계산.
   (neu 테마의 bgCss와 같은 기법 — CSS 변수만 바꾸므로 드래그 중에도 안전) */
function updateDockNeu() {
  const dock = $("#colorDock");
  const cur = document.body.dataset.theme;
  const def = BG_DEFS[cur];
  if (!dock || !def) return;
  const base = (customBgs[cur] || def.colors)[def.base];
  const { r, g, b } = hexToRgb(base);
  const isLight = (.299 * r + .587 * g + .114 * b) > 128;
  dock.style.setProperty("--dock-bg", base);
  dock.style.setProperty("--dock-dark", darken(base, isLight ? .18 : .55));
  dock.style.setProperty("--dock-light", isLight ? lighten(base, .9) : lighten(base, .1));
  dock.style.setProperty("--dock-text", isLight ? darken(base, .72) : lighten(base, .75));
  dock.style.setProperty("--dock-muted", isLight ? darken(base, .5) : lighten(base, .5));
}

function applyAccents() {
  accentStyleTag.textContent =
    Object.entries(customAccents).map(([k, v]) => accentCss(k, v)).join("\n") + "\n" +
    Object.entries(customBgs).map(([k, v]) => bgCss(k, v)).join("\n");
  updateDockNeu();
  /* 주의: 여기서 색상판을 다시 그리면 안 됨 —
     드래그로 색을 고르는 도중에 input이 파괴돼 실시간 반영이 끊긴다. */
  try {
    localStorage.setItem("ui-dogam-accents", JSON.stringify(customAccents));
    localStorage.setItem("ui-dogam-bgs", JSON.stringify(customBgs));
  } catch (e) {}
}

function syncColorPickers() {
  const cur = document.body.dataset.theme;
  const pick = $("#accentPick");
  if (pick && cur) pick.value = customAccents[cur] || THEME_ACCENTS[cur] || "#2563eb";
  renderBgPicks();
}

function renderBgPicks() {
  const cur = document.body.dataset.theme;
  const def = BG_DEFS[cur];
  if (!def) return;
  const colors = customBgs[cur] || def.colors;
  const labels = themeInfo(cur).bg || [];
  $("#bgPicks").innerHTML = colors.map((c, i) =>
    `<span class="bg-slot"><input type="color" data-slot="${i}" value="${c}"><small>${labels[i] || ""}</small></span>`
  ).join("");
}

$("#bgPicks").addEventListener("input", e => {
  const input = e.target.closest("input[type=color]");
  if (!input) return;
  const cur = document.body.dataset.theme;
  if (!customBgs[cur]) customBgs[cur] = [...BG_DEFS[cur].colors];
  customBgs[cur][Number(input.dataset.slot)] = input.value;
  applyAccents();
});

$("#accentPick").addEventListener("input", () => {
  customAccents[document.body.dataset.theme] = $("#accentPick").value;
  applyAccents();
});
$("#accentReset").addEventListener("click", () => {
  delete customAccents[document.body.dataset.theme];
  delete customBgs[document.body.dataset.theme];
  applyAccents();
  syncColorPickers();
  toast(t("toast.reset"));
});

/* ---------- 스타일 피커 ---------- */
const picker = $("#stylePicker");
Object.keys(THEME_BASE).forEach(key => {
  const b = document.createElement("button");
  b.className = "style-chip";
  b.dataset.theme = key;
  b.setAttribute("role", "tab");
  b.addEventListener("click", () => setTheme(key));
  picker.appendChild(b);
});
function paintChips() {
  $$(".style-chip").forEach(chip => {
    const ti = themeInfo(chip.dataset.theme);
    chip.innerHTML = `<span>${ti.emoji} ${ti.name}</span>` + (ti.name === ti.en ? "" : `<small>${ti.en}</small>`);
  });
}

function setTheme(key) {
  const ti = themeInfo(key);
  document.body.dataset.theme = key;
  $$(".style-chip").forEach(c => c.classList.toggle("is-on", c.dataset.theme === key));
  $("#styleName").textContent = `${ti.emoji} ${nameWithEn(ti.name, ti.en)}`;
  $("#styleDesc").textContent = ti.desc;
  $("#styleGood").textContent = ti.good;
  $("#styleWarn").textContent = ti.warn;
  $("#styleKeys").textContent = ti.keys;
  /* 실험실 캔버스는 페이지 테마를 그대로 따른다 — 색상 독 변경이 실험실에도 실시간 반영 */
  pgCanvas.dataset.theme = key;
  if (pgBgSel.options.length) pgBgSel.value = key;
  applyAccents();
  syncColorPickers();
  try { localStorage.setItem("ui-dogam-theme", key); } catch (e) {}
}

$("#copyStyle").addEventListener("click", () => {
  const ti = themeInfo(document.body.dataset.theme);
  copyText(nameWithEn(ti.name, ti.en));
});

/* ---------- AI 프롬프트 복사 (현재 스타일 + 커스텀 색 포함) ---------- */
$("#copyPrompt").addEventListener("click", () => {
  const cur = document.body.dataset.theme;
  const ti = themeInfo(cur);
  const accent = customAccents[cur] || THEME_ACCENTS[cur];
  const bgs = (customBgs[cur] || BG_DEFS[cur].colors).join(", ");
  const txt = t("prompt.template")
    .replace("{style}", nameWithEn(ti.name, ti.en))
    .replace("{keys}", ti.keys)
    .replace("{accent}", accent)
    .replace("{bg}", bgs);
  navigator.clipboard?.writeText(txt)
    .then(() => toast(t("toast.prompt")))
    .catch(() => toast(t("toast.copyFail")));
});

/* ---------- 영어 이름 복사 (위임: 재렌더돼도 동작) ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-copy]");
  if (b) copyText(b.dataset.copy);
});

/* ---------- 슬라이더 ---------- */
const slider = $("#demoSlider");
slider.addEventListener("input", () => {
  $("#sliderVal").textContent = slider.value;
  slider.style.setProperty("--fill", slider.value + "%");
});

/* ---------- 스테퍼 ---------- */
let stepCount = 2;
$$(".step-btn").forEach(b =>
  b.addEventListener("click", () => {
    stepCount = Math.min(99, Math.max(0, stepCount + Number(b.dataset.step)));
    $("#stepVal").textContent = stepCount;
  })
);

/* ---------- 드롭다운 ---------- */
const dd = $("#demoDd");
$$(".dd-item", dd).forEach(item =>
  item.addEventListener("click", () => {
    $$(".dd-item", dd).forEach(i => i.classList.remove("is-on"));
    item.classList.add("is-on");
    $("summary b", dd).textContent = item.textContent;
    dd.removeAttribute("open");
  })
);
document.addEventListener("click", e => {
  if (!dd.contains(e.target)) dd.removeAttribute("open");
});

/* ---------- 별점 ---------- */
let rating = 3;
const ratingEl = $("#demoRating");
function paintRating() {
  $$("button", ratingEl).forEach(b => b.classList.toggle("is-on", Number(b.dataset.v) <= rating));
  $("#ratingTxt").textContent = `${rating} / 5`;
}
$$("button", ratingEl).forEach(b =>
  b.addEventListener("click", () => { rating = Number(b.dataset.v); paintRating(); })
);
paintRating();

/* ---------- 탭 ---------- */
let curTab = 0;
$$("#demoTabs .tab").forEach((tab, i) =>
  tab.addEventListener("click", () => {
    $$("#demoTabs .tab").forEach(tb => tb.classList.remove("is-on"));
    tab.classList.add("is-on");
    curTab = i;
    $("#tabPanel").textContent = t(`d.tabText${i + 1}`);
  })
);

/* ---------- 캐러셀 ---------- */
let slide = 0;
const track = $("#demoCarousel .car-track");
const dots = $$("#demoCarousel .car-dots i");
function goSlide(n) {
  slide = (n + 3) % 3;
  track.style.transform = `translateX(-${slide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("is-on", i === slide));
}
$("#demoCarousel .car-prev").addEventListener("click", () => goSlide(slide - 1));
$("#demoCarousel .car-next").addEventListener("click", () => goSlide(slide + 1));

/* ---------- 프로그레스 바 ---------- */
$("#progressBtn").addEventListener("click", () => {
  const bar = $("#demoProgress");
  bar.style.transition = "none";
  bar.style.width = "0%";
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      bar.style.transition = "";
      bar.style.width = "100%";
    })
  );
});

/* ---------- 토스트 데모 ---------- */
$("#toastBtn").addEventListener("click", () => toast(t("d.toastMsg")));

/* ---------- 모달 ---------- */
const modal = $("#demoModal");
$("#modalBtn").addEventListener("click", () => modal.showModal());
$("#modalCancel").addEventListener("click", () => modal.close());
$("#modalOk").addEventListener("click", () => { modal.close(); toast(t("toast.deleted")); });
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ---------- 사전 카드 렌더 ---------- */
const TIER_CLASS = { beginner: "badge-ok", mid: "badge-warn", senior: "badge-danger" };
function dictCard(group, base) {
  const entry = dictEntry(group, base.id);
  const tierBadge = base.tier ? `<span class="badge ${TIER_CLASS[base.tier]}">${t("tier." + base.tier)}</span>` : "";
  return `<article class="dict-card">
    <h4><span class="dict-emoji">${base.emoji}</span>${entry.label} ${tierBadge}</h4>
    <p class="dict-en-row"><button class="en" data-copy="${base.en}">${base.en}</button></p>
    <p>${entry.desc}</p>
  </article>`;
}
function renderDicts() {
  $("#styleDict").innerHTML = STYLE_DICT_BASE.map(b => dictCard("styleDict", b)).join("");
  $("#glossaryGrid").innerHTML = GLOSSARY_BASE.map(b => dictCard("glossary", b)).join("");
}

/* ============================================================
   믹스 & 매치 실험실 (Playground)
   {N} = 항목 번호(라디오 그룹 분리), {t:key} = 번역 문자열
   ============================================================ */
const PG_ELEMENTS = {
  button:   { en: "Button", html: `<button class="btn btn-primary">{t:d.btnPrimaryShort}</button><button class="btn btn-secondary">{t:d.btnSecondaryShort}</button>` },
  toggle:   { en: "Toggle Switch", html: `<label class="toggle-row"><span>{t:d.notify}</span><input type="checkbox" class="toggle" checked><i></i></label>` },
  checkbox: { en: "Checkbox", html: `<label class="check"><input type="checkbox" checked><i></i>{t:d.termsShort}</label><label class="check"><input type="checkbox"><i></i>{t:d.newsletter}</label>` },
  radio:    { en: "Radio Button", html: `<label class="radio"><input type="radio" name="pg-r{N}" checked><i></i>{t:d.planFree}</label><label class="radio"><input type="radio" name="pg-r{N}"><i></i>{t:d.planProShort}</label>` },
  slider:   { en: "Slider", html: `<div class="slider-row" style="min-width:200px"><span>🔊</span><input type="range" class="slider" min="0" max="100" value="60" style="--fill:60%"></div>` },
  stepper:  { en: "Stepper", html: `<div class="stepper"><button class="step-btn" data-step="-1">−</button><span class="step-val">2</span><button class="step-btn" data-step="1">+</button></div>` },
  seg:      { en: "Segmented Control", html: `<div class="seg"><label><input type="radio" name="pg-s{N}" checked><span>{t:d.daily}</span></label><label><input type="radio" name="pg-s{N}"><span>{t:d.weekly}</span></label><label><input type="radio" name="pg-s{N}"><span>{t:d.monthly}</span></label></div>` },
  textfield:{ en: "Text Field", html: `<div class="field" style="min-width:200px"><label>{t:d.email}</label><input type="email" class="input" placeholder="you@example.com"></div>` },
  dropdown: { en: "Dropdown", html: `<details class="dd"><summary>{t:d.sort}<b>{t:d.popular}</b></summary><ul><li class="dd-item is-on">{t:d.popular}</li><li class="dd-item">{t:d.newest}</li><li class="dd-item">{t:d.priceLow}</li></ul></details>` },
  search:   { en: "Search Bar", html: `<div class="search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="{t:d.searchPhShort}"><kbd>⌘K</kbd></div>` },
  rating:   { en: "Rating", html: `<div class="rating"><button class="is-on">★</button><button class="is-on">★</button><button class="is-on">★</button><button>★</button><button>★</button><span class="rating-txt">3 / 5</span></div>` },
  card:     { en: "Card", html: `<div class="card"><div class="card-img">🌃</div><div class="card-body"><h4>{t:d.cardTitleShort}</h4><p>{t:d.cardDescShort}</p><div class="card-foot"><span class="badge badge-accent">{t:d.live}</span><button class="btn btn-primary btn-sm">{t:d.listen}</button></div></div></div>` },
  badge:    { en: "Badge", html: `<span class="badge badge-accent">{t:d.badgeNew}</span><span class="badge badge-ok">{t:d.badgeOk}</span><span class="badge badge-danger">{t:d.badgeSale}</span>` },
  chip:     { en: "Chip", html: `<button class="chip is-on">{t:d.chipAll}</button><button class="chip">{t:d.chipJazz}</button><button class="chip">{t:d.chipLofi}</button>` },
  avatar:   { en: "Avatar", html: `<div class="av-stack"><span class="avatar av-1">A</span><span class="avatar av-2">B</span><span class="avatar av-3">C</span><span class="avatar av-more">+5</span></div>` },
  table:    { en: "Table", wide: true, html: `<table class="table"><thead><tr><th>{t:d.song}</th><th>{t:d.length}</th><th>{t:d.status}</th></tr></thead><tbody><tr><td>Rainy Night</td><td>3:42</td><td><span class="badge badge-ok">{t:d.badgePublic}</span></td></tr><tr><td>City Lights</td><td>4:15</td><td><span class="badge badge-warn">{t:d.badgeReview}</span></td></tr></tbody></table>` },
  accordion:{ en: "Accordion", html: `<details class="acc" style="min-width:240px" open><summary>{t:d.acc1q}</summary><p>{t:d.acc1aShort}</p></details>` },
  progress: { en: "Progress Bar", html: `<div class="progress" style="min-width:200px"><i style="width:65%"></i></div>` },
  spinner:  { en: "Spinner", html: `<span class="spinner"></span>` },
  alert:    { en: "Alert Banner", wide: true, html: `<div class="alert alert-info">{t:d.alertInfoShort}</div>` },
  pager:    { en: "Pagination", html: `<nav class="pager"><button>‹</button><button>1</button><button class="is-on">2</button><button>3</button><button>›</button></nav>` },
  stat:     { en: "Stat Card", html: `<div class="stat"><small>{t:d.statVisitors}</small><b>12,480</b><span class="stat-up">▲ 18%</span></div>` },
  textarea: { en: "Textarea", html: `<div class="field" style="min-width:220px"><label>{t:d.review}</label><textarea class="input" rows="2" placeholder="{t:d.reviewPh}"></textarea></div>` },
  datepicker:{ en: "Date Picker", html: `<div class="field"><label>{t:d.checkin}</label><input type="date" class="input" value="2026-07-07"></div>` },
  upload:   { en: "File Upload", html: `<label class="dropzone" style="min-width:220px"><span class="dz-icon">📂</span><span>{t:d.dropClickShort}</span><small>{t:d.dropHint}</small></label>` },
  navbar:   { en: "Navigation Bar", wide: true, html: `<div class="mock-navbar"><b class="mock-logo">◆ Logo</b><nav><a class="is-on">{t:d.home}</a><a>{t:d.product}</a><a>{t:d.pricing}</a></nav><button class="btn btn-primary btn-sm">{t:d.start}</button></div>` },
  tabs:     { en: "Tabs", html: `<div style="min-width:220px"><div class="tabs"><button class="tab is-on">{t:d.tabIntro}</button><button class="tab">{t:d.tabReview}</button><button class="tab">{t:d.tabQa}</button></div></div>` },
  crumb:    { en: "Breadcrumb", html: `<nav class="crumb"><a>{t:d.home}</a><i>›</i><a>{t:d.crumbOuter}</a><i>›</i><b>{t:d.crumbCoat}</b></nav>` },
  tabbar:   { en: "Bottom Tab Bar", html: `<div class="mock-tabbar" style="min-width:260px"><button class="is-on"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z"/></svg><span>{t:d.home}</span></button><button><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>{t:d.searchTab}</span></button><button><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/></svg><span>{t:d.my}</span></button></div>` },
  drawer:   { en: "Drawer / Side Menu", wide: true, html: `<div class="mock-drawer-stage"><div class="mock-drawer"><b>{t:d.menu}</b><a class="is-on">{t:d.dashboard}</a><a>{t:d.files}</a><a>{t:d.settings}</a></div><div class="mock-drawer-body"><div class="sk-line" style="width:80%"></div><div class="sk-line" style="width:60%"></div></div></div>` },
  tooltip:  { en: "Tooltip", html: `<button class="btn btn-secondary tip" data-tip="{t:d.tipText2}">{t:d.tipHover2}</button>` },
  carousel: { en: "Carousel", html: `<div class="carousel" style="width:280px"><div class="car-track"><div class="car-slide">{t:d.pgBanner1}</div><div class="car-slide">{t:d.pgBanner2}</div><div class="car-slide">{t:d.pgBanner3}</div></div><button class="car-btn car-prev">‹</button><button class="car-btn car-next">›</button><div class="car-dots"><i class="is-on"></i><i></i><i></i></div></div>` },
  timeline: { en: "Timeline", html: `<ol class="timeline" style="min-width:200px"><li class="is-done"><b>{t:d.tlOrder}</b><span>{t:d.tlDate1Short}</span></li><li class="is-now"><b>{t:d.tlMoving}</b><span>{t:d.tlTodayShort}</span></li><li><b>{t:d.tlDone}</b><span>{t:d.tlPlanned}</span></li></ol>` },
  empty:    { en: "Empty State", html: `<div class="empty"><span class="empty-icon">🗂️</span><b>{t:d.emptyTitle}</b><p>{t:d.emptyDescShort}</p><button class="btn btn-primary btn-sm">{t:d.emptyBtnShort}</button></div>` },
  skeleton: { en: "Skeleton", html: `<div class="sk-card" style="min-width:220px"><div class="sk-avatar"></div><div class="sk-lines"><div class="sk-line" style="width:70%"></div><div class="sk-line" style="width:45%"></div></div></div>` },
  toastEl:  { en: "Toast", labelKey: "el.toast", html: `<div class="toast-item" style="animation:none">{t:d.toastSaved}</div>` },
};
function pgElLabel(key) { return t(PG_ELEMENTS[key].labelKey || `el.${key}`); }

/* 기본 조합: 뉴모피즘 버튼·스테퍼 + 브루탈 드롭다운 (배경은 페이지 테마를 따름) */
let pgItems = [
  { el: "button", theme: "neu" },
  { el: "stepper", theme: "neu" },
  { el: "dropdown", theme: "brutal" },
];
try {
  const savedPg = JSON.parse(localStorage.getItem("ui-dogam-pg") || "null");
  if (savedPg && Array.isArray(savedPg.items)) {
    pgItems = savedPg.items.filter(i => PG_ELEMENTS[i.el] && THEME_BASE[i.theme]);
  }
} catch (e) {}
if (new URLSearchParams(location.search).get("pgdemo")) {
  pgItems = [
    { el: "navbar", theme: "material" }, { el: "tabs", theme: "glass" },
    { el: "carousel", theme: "y2k" }, { el: "timeline", theme: "brutal" },
    { el: "skeleton", theme: "neu" }, { el: "empty", theme: "clay" },
    { el: "tooltip", theme: "darklux" }, { el: "crumb", theme: "pixel" },
    { el: "tabbar", theme: "frutiger" }, { el: "upload", theme: "vaporwave" },
    { el: "datepicker", theme: "notion" }, { el: "toastEl", theme: "neon" },
    { el: "drawer", theme: "linear" },
  ];
}

const pgBgSel = $("#pgBg"), pgElSel = $("#pgEl"), pgThemeSel = $("#pgElTheme"), pgCanvas = $("#pgCanvas");

function fillPgSelects() {
  const keepEl = pgElSel.value, keepTheme = pgThemeSel.value;
  pgBgSel.innerHTML = ""; pgThemeSel.innerHTML = ""; pgElSel.innerHTML = "";
  Object.keys(THEME_BASE).forEach(key => {
    const ti = themeInfo(key);
    pgBgSel.insertAdjacentHTML("beforeend", `<option value="${key}">${ti.emoji} ${ti.name}</option>`);
    pgThemeSel.insertAdjacentHTML("beforeend", `<option value="${key}">${ti.emoji} ${ti.name}</option>`);
  });
  Object.entries(PG_ELEMENTS).forEach(([key, e]) => {
    pgElSel.insertAdjacentHTML("beforeend", `<option value="${key}">${nameWithEn(pgElLabel(key), e.en)}</option>`);
  });
  pgBgSel.value = document.body.dataset.theme;
  if (keepEl) pgElSel.value = keepEl;
  if (keepTheme) pgThemeSel.value = keepTheme;
}

function pgSave() {
  try { localStorage.setItem("ui-dogam-pg", JSON.stringify({ items: pgItems })); } catch (e) {}
}

/* 실험실 조합을 실제 도감 카드에도 입힌다 — 같은 요소가 여러 번 있으면 마지막 항목이 이김 */
function applyLiveMix() {
  const map = {};
  pgItems.forEach(it => { map[it.el] = it.theme; });
  $$(".spec[data-el]").forEach(card => {
    const demo = $(".demo", card);
    if (!demo) return;
    const th = map[card.dataset.el];
    let tag = $(".demo-mix-tag", demo);
    if (th) {
      demo.dataset.theme = th;
      const ti = themeInfo(th);
      if (!tag) { tag = document.createElement("span"); tag.className = "demo-mix-tag"; demo.appendChild(tag); }
      tag.textContent = `${ti.emoji} ${ti.name}`;
    } else {
      demo.removeAttribute("data-theme");
      if (tag) tag.remove();
    }
  });
}

function pgRender() {
  pgCanvas.dataset.theme = document.body.dataset.theme;
  if (!pgItems.length) {
    pgCanvas.innerHTML = `<div class="pg-empty"><b>${t("pg.empty.title")}</b><span>${t("pg.empty.sub")}</span></div>`;
  } else {
    pgCanvas.innerHTML = pgItems.map((item, i) => {
      const el = PG_ELEMENTS[item.el], ti = themeInfo(item.theme);
      return `<div class="pg-el${el.wide ? " pg-el-wide" : ""}" data-theme="${item.theme}" data-i="${i}">
        <span class="pg-tag">${ti.emoji} ${ti.name} · ${pgElLabel(item.el)}</span>
        <button class="pg-handle" title="${tAttr("pg.handle")}">⠿</button>
        <button class="pg-x" data-i="${i}" title="${tAttr("pg.remove")}">✕</button>
        <div class="pg-el-body" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${fillTokens(el.html).replaceAll("{N}", i)}</div>
      </div>`;
    }).join("");
  }
  $("#pgChips").innerHTML = pgItems.map((item, i) =>
    `<span class="pg-chip">${themeInfo(item.theme).emoji} ${themeInfo(item.theme).name} ${pgElLabel(item.el)}<button data-i="${i}" title="${tAttr("pg.remove")}">✕</button></span>`
  ).join("");
  applyLiveMix();
  pgSave();
}

$("#pgAdd").addEventListener("click", () => {
  pgItems.push({ el: pgElSel.value, theme: pgThemeSel.value });
  pgRender();
});
pgBgSel.addEventListener("change", () => setTheme(pgBgSel.value));
$("#pgClear").addEventListener("click", () => { pgItems = []; pgRender(); });
$("#pgChips").addEventListener("click", e => {
  const b = e.target.closest("button[data-i]");
  if (b) { pgItems.splice(Number(b.dataset.i), 1); pgRender(); }
});

/* 캔버스 안 요소들의 간단한 동작 (빼기, 스테퍼, 별점, 드롭다운) */
pgCanvas.addEventListener("click", e => {
  const x = e.target.closest(".pg-x");
  if (x) { pgItems.splice(Number(x.dataset.i), 1); pgRender(); return; }
  const step = e.target.closest(".step-btn");
  if (step) {
    const val = step.parentElement.querySelector(".step-val");
    val.textContent = Math.min(99, Math.max(0, Number(val.textContent) + Number(step.dataset.step)));
    return;
  }
  const star = e.target.closest(".rating button");
  if (star) {
    const stars = [...star.parentElement.querySelectorAll("button")];
    const n = stars.indexOf(star) + 1;
    stars.forEach((s, i) => s.classList.toggle("is-on", i < n));
    const txt = star.parentElement.querySelector(".rating-txt");
    if (txt) txt.textContent = `${n} / 5`;
    return;
  }
  const item = e.target.closest(".dd-item");
  if (item) {
    const ddEl = item.closest(".dd");
    ddEl.querySelectorAll(".dd-item").forEach(i => i.classList.remove("is-on"));
    item.classList.add("is-on");
    ddEl.querySelector("summary b").textContent = item.textContent;
    ddEl.removeAttribute("open");
    return;
  }
  const tab = e.target.closest(".tab");
  if (tab) {
    tab.parentElement.querySelectorAll(".tab").forEach(tb => tb.classList.remove("is-on"));
    tab.classList.add("is-on");
    return;
  }
  const carBtn = e.target.closest(".car-btn");
  if (carBtn) {
    const car = carBtn.closest(".carousel");
    const carTrack = car.querySelector(".car-track");
    const n = carTrack.children.length;
    const cur = Number(car.dataset.i || 0);
    const next = (cur + (carBtn.classList.contains("car-next") ? 1 : -1) + n) % n;
    car.dataset.i = next;
    carTrack.style.transform = `translateX(-${next * 100}%)`;
    [...car.querySelectorAll(".car-dots i")].forEach((d, i) => d.classList.toggle("is-on", i === next));
  }
});

/* 드래그로 순서 바꾸기 (⠿ 손잡이, 마우스+터치 겸용) */
let dragEl = null;
pgCanvas.addEventListener("pointerdown", e => {
  const handle = e.target.closest(".pg-handle");
  if (!handle) return;
  e.preventDefault();
  dragEl = handle.closest(".pg-el");
  dragEl.classList.add("pg-dragging");
  handle.setPointerCapture(e.pointerId);
});
pgCanvas.addEventListener("pointermove", e => {
  if (!dragEl) return;
  const over = document.elementFromPoint(e.clientX, e.clientY)?.closest(".pg-el");
  if (!over || over === dragEl || over.parentElement !== pgCanvas) return;
  const els = [...pgCanvas.querySelectorAll(".pg-el")];
  if (els.indexOf(dragEl) < els.indexOf(over)) over.after(dragEl);
  else over.before(dragEl);
});
function endDrag() {
  if (!dragEl) return;
  dragEl.classList.remove("pg-dragging");
  dragEl = null;
  pgItems = [...pgCanvas.querySelectorAll(".pg-el")].map(el => pgItems[Number(el.dataset.i)]);
  pgRender();
}
pgCanvas.addEventListener("pointerup", endDrag);
pgCanvas.addEventListener("pointercancel", endDrag);

$("#pgRecipe").addEventListener("click", () => {
  const bg = themeInfo(document.body.dataset.theme);
  const lines = [
    t("recipe.head"),
    fillPair(t("recipe.bg"), "theme", bg.name, bg.en),
    ...pgItems.map(item => {
      const ti = themeInfo(item.theme);
      return fillPair(fillPair(t("recipe.item"), "el", pgElLabel(item.el), PG_ELEMENTS[item.el].en), "theme", ti.name, ti.en);
    }),
    t("recipe.tail")
  ];
  navigator.clipboard?.writeText(lines.join("\n"))
    .then(() => toast(t("toast.recipe")))
    .catch(() => toast(t("toast.copyFail")));
});

/* ============================================================
   사이트 검색 — 카드 실시간 필터 (Ctrl+K / "/")
   ============================================================ */
const searchInput = $("#siteSearch");
const searchCount = $("#searchCount");
function runSearch() {
  const q = searchInput.value.trim().toLowerCase();
  let total = 0;
  $$("main .cat").forEach(cat => {
    if (cat.id === "playground") { cat.hidden = !!q; return; }
    let hits = 0;
    $$(".spec, .dict-card", cat).forEach(cardEl => {
      const hit = !q || cardEl.textContent.toLowerCase().includes(q);
      cardEl.hidden = !hit;
      if (hit) hits++;
    });
    cat.hidden = !!q && !hits;
    total += hits;
  });
  searchCount.hidden = !q;
  if (q) searchCount.textContent = t("search.results").replace("{n}", total);
}
searchInput.addEventListener("input", runSearch);
searchInput.addEventListener("keydown", e => {
  if (e.key === "Escape") { searchInput.value = ""; runSearch(); searchInput.blur(); }
});
document.addEventListener("keydown", e => {
  const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
  if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
});

/* ============================================================
   스크롤스파이 — 현재 보고 있는 섹션을 헤더 내비에 표시
   ============================================================ */
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    $$(".site-nav a").forEach(a =>
      a.classList.toggle("is-on", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-15% 0px -75% 0px" });
$$("main .cat").forEach(sec => spy.observe(sec));

/* ---------- 맨 위로 버튼 ---------- */
const toTop = $("#toTop");
addEventListener("scroll", () => { toTop.hidden = scrollY < 600; }, { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* ============================================================
   언어 적용 + 초기화
   ============================================================ */
function applyI18nDom() {
  const l = locale();
  document.documentElement.lang = l.htmlLang || LANG;
  document.title = l.meta?.title || I18N.ko.meta.title;
  $('meta[name="description"]')?.setAttribute("content", l.meta?.description || I18N.ko.meta.description);
  $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
  $$("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  $$("[data-i18n-tip]").forEach(el => { el.setAttribute("data-tip", t(el.dataset.i18nTip)); });
}

function applyLocale(lang) {
  LANG = I18N[lang] ? lang : "ko";
  try { localStorage.setItem("ui-dogam-lang", LANG); } catch (e) {}
  applyI18nDom();
  paintChips();
  setTheme(document.body.dataset.theme);
  renderDicts();
  fillPgSelects();
  pgRender();
  $("#tabPanel").textContent = t(`d.tabText${curTab + 1}`);
  runSearch();
}

/* 언어 선택 드롭다운 */
const langSel = $("#langSel");
Object.entries(LANGS).forEach(([code, name]) =>
  langSel.insertAdjacentHTML("beforeend", `<option value="${code}">${name}</option>`));
langSel.addEventListener("change", () =>
  loadLocale(langSel.value).then(() => applyLocale(langSel.value)));

/* ---------- 초기 상태 결정 ---------- */
let saved = "flat";
try { saved = localStorage.getItem("ui-dogam-theme") || "flat"; } catch (e) {}
const urlTheme = new URLSearchParams(location.search).get("theme");
if (urlTheme) saved = urlTheme;
if (!THEME_BASE[saved]) saved = "flat";
if (urlAccent && /^[0-9a-fA-F]{6}$/.test(urlAccent)) customAccents[saved] = "#" + urlAccent;
const urlBg = new URLSearchParams(location.search).get("bg");
if (urlBg) {
  const parts = urlBg.split("-").filter(h => /^[0-9a-fA-F]{6}$/.test(h)).map(h => "#" + h);
  if (parts.length) customBgs[saved] = BG_DEFS[saved].colors.map((c, i) => parts[i] || c);
}
document.body.dataset.theme = saved;

let startLang = "";
try { startLang = localStorage.getItem("ui-dogam-lang") || ""; } catch (e) {}
const urlLang = new URLSearchParams(location.search).get("lang");
if (urlLang) startLang = urlLang;
if (!LANGS[startLang]) {
  const nav = (navigator.language || "ko").slice(0, 2);
  startLang = LANGS[nav] ? nav : "en";
}
langSel.value = startLang;

/* 한국어(내장)는 즉시, 그 외 언어는 로드 후 적용 */
if (startLang === "ko") applyLocale("ko");
else {
  applyLocale("ko"); /* 로딩 동안 기본 표시 */
  loadLocale(startLang).then(() => applyLocale(startLang));
}
