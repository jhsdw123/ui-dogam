/* ============================================================
   app.js — 스타일 전환 + 요소 데모 동작
   ============================================================ */

/* ---------- 7가지 스타일 데이터 ---------- */
const THEMES = {
  flat: {
    name: "미니멀 & 플랫", en: "Flat / Minimal Design", emoji: "⬜",
    desc: "그림자와 장식을 최소화하고 여백·타이포그래피로 승부하는 스타일. 오늘날 가장 무난하고 실패 없는 기본기예요.",
    good: "생산성 도구, 문서·업무 앱, 스타트업 랜딩 페이지 등 거의 모든 곳.",
    warn: "잘못하면 밋밋하고 심심해 보일 수 있어요. 여백과 글자 크기 조절이 실력의 전부.",
    keys: "여백, 단순한 색, 얇은 테두리, 은은한 그림자"
  },
  glass: {
    name: "글래스모피즘", en: "Glassmorphism", emoji: "🪟",
    desc: "반투명한 유리판이 떠 있는 듯한 스타일. 뒤 배경이 비쳐 보이는 블러(흐림) 효과가 핵심이에요. macOS·iOS가 대표 주자.",
    good: "음악 플레이어, 대시보드, 화려한 배경 위의 카드 UI.",
    warn: "배경이 단색이면 유리 느낌이 안 살아요. 화려한 배경 + 반투명 카드가 세트. 글자 가독성 주의.",
    keys: "backdrop blur, 반투명(투명도 10~20%), 얇은 흰 테두리, 그라데이션 배경"
  },
  neu: {
    name: "뉴모피즘", en: "Neumorphism", emoji: "🔘",
    desc: "배경에서 요소가 찰흙처럼 '눌려 나온' 듯한 스타일. 배경과 요소가 같은 색이고, 밝은 그림자 + 어두운 그림자를 동시에 써요.",
    good: "음악 컨트롤러, 스마트홈 앱처럼 '만지고 싶은' 버튼이 중요한 화면.",
    warn: "명암 차이가 작아서 시각적 구분이 약해요. 접근성(저시력 사용자)에 불리해 포인트로만 쓰는 게 좋아요.",
    keys: "이중 그림자(밝음+어둠), 배경과 같은 색, 부드러운 곡면, 눌린 효과(inset)"
  },
  clay: {
    name: "클레이모피즘", en: "Claymorphism", emoji: "🧸",
    desc: "말랑한 점토(clay) 장난감 같은 3D 느낌의 스타일. 뚱뚱한 라운딩 + 안쪽 그림자로 통통한 볼륨감을 만들어요.",
    good: "어린이·캐주얼 앱, 게임, 친근한 느낌의 온보딩 화면, NFT·일러스트 사이트.",
    warn: "귀여운 만큼 진지한 서비스(금융, 의료)엔 안 어울려요.",
    keys: "파스텔 색, 아주 큰 라운딩, 안쪽 그림자 2겹, 통통한 볼륨감"
  },
  material: {
    name: "머티리얼 디자인", en: "Material Design", emoji: "📄",
    desc: "구글이 만든 디자인 규칙. '종이가 겹겹이 쌓인 세계'라는 컨셉으로, 그림자 높이(엘리베이션)로 층을 표현해요. 안드로이드 기본 스타일.",
    good: "안드로이드 앱, 구글 스타일이 익숙한 사용자를 위한 서비스.",
    warn: "규칙이 촘촘해서 자유분방한 개성을 내긴 어려워요. '구글 앱 같다'는 인상을 줄 수 있어요.",
    keys: "엘리베이션(그림자 층), 알약 버튼, 리플 효과, 보라 계열 M3 팔레트"
  },
  neon: {
    name: "네온 / 사이버펑크", en: "Neon / Cyberpunk", emoji: "🌆",
    desc: "어두운 밤 도시의 네온사인처럼 빛나는 스타일. 검은 배경 + 형광색 글로우(발광) 효과가 핵심이에요.",
    good: "게임, 음악·스트리밍, 크립토, 테크 컨퍼런스 사이트처럼 '힙한' 무드가 필요한 곳.",
    warn: "오래 보면 눈이 피로해요. 형광색은 포인트로만, 본문은 차분한 색으로.",
    keys: "다크 배경, 형광 시안·마젠타, 글로우(빛 번짐), 모노스페이스 글꼴, 그리드"
  },
  brutal: {
    name: "네오브루탈리즘", en: "Neubrutalism", emoji: "🧱",
    desc: "일부러 투박하게! 두꺼운 검은 테두리, 원색, 픽셀처럼 떨어지는 그림자가 특징. '너무 매끈한 디자인'에 대한 반항이에요.",
    good: "포트폴리오, 인디 브랜드, Z세대 타깃 서비스, 개성이 무기인 사이트. (Figma·Gumroad가 이 계열)",
    warn: "호불호가 커요. 대기업·신뢰가 중요한 서비스엔 위험할 수 있어요.",
    keys: "두꺼운 검정 테두리, 딱 떨어지는 그림자(blur 없음), 원색, 굵은 글씨"
  }
};

/* ---------- 스타일 사전 (변신 미지원 스타일 포함) ---------- */
const STYLE_DICT = [
  { emoji: "🏺", ko: "스큐어모피즘", en: "Skeuomorphism", desc: "실제 사물을 그대로 본뜬 스타일. 가죽 수첩 같은 메모 앱, 나무 책장 등 초기 아이폰이 대표적. 요즘은 레트로 감성으로 다시 인기." },
  { emoji: "🌌", ko: "오로라 그라데이션", en: "Aurora / Mesh Gradient", desc: "여러 색이 오로라처럼 부드럽게 섞인 배경. Stripe, Linear 같은 테크 회사 사이트의 단골. 글래스모피즘과 짝을 이뤄요." },
  { emoji: "🍱", ko: "벤토 그리드", en: "Bento Grid", desc: "일본 도시락(벤토)처럼 크고 작은 칸을 짜맞춘 레이아웃. 애플 제품 소개 페이지가 대표적. 요소 배치 방식에 가까워요." },
  { emoji: "🎪", ko: "멤피스 디자인", en: "Memphis Design", desc: "80년대풍 알록달록한 도형·패턴이 통통 튀는 스타일. 유쾌하고 젊은 브랜드에 어울려요." },
  { emoji: "🇨🇭", ko: "스위스 / 인터내셔널", en: "Swiss Style", desc: "격자(그리드)와 타이포그래피가 주인공인 정갈한 편집 디자인. 잡지·포스터 느낌의 웹사이트에 쓰여요." },
  { emoji: "👾", ko: "레트로 픽셀", en: "Retro / Pixel Art", desc: "옛날 게임기 화면처럼 픽셀과 도트로 표현. 인디 게임, 이벤트 페이지에서 향수를 자극해요." },
  { emoji: "🌑", ko: "다크 모드", en: "Dark Mode", desc: "어두운 배경 + 밝은 글자 테마. 스타일이라기보다 '모드'지만, 눈의 피로를 줄이고 몰입감을 높여요. 요즘 앱의 필수 옵션." },
  { emoji: "✏️", ko: "핸드드로운 / 두들", en: "Hand-drawn / Doodle", desc: "손으로 그린 듯한 삐뚤빼뚤 선과 낙서 느낌. 친근하고 인간적인 브랜드(노션 일러스트 등)에 어울려요." },
];

/* ---------- 용어 사전 ---------- */
const GLOSSARY = [
  { emoji: "🫧", ko: "여백", en: "Whitespace", desc: "요소 사이의 빈 공간. 초보와 고수의 차이가 가장 크게 나는 부분! 여백이 넉넉하면 고급스러워 보여요." },
  { emoji: "🔤", ko: "타이포그래피", en: "Typography", desc: "글꼴 선택 + 크기·굵기·줄간격 조절의 기술. 디자인의 70%는 글자가 결정해요." },
  { emoji: "🎨", ko: "컬러 팔레트", en: "Color Palette", desc: "사이트에서 쓰는 색 묶음. 보통 주인공 색(Primary) 1개 + 보조색 + 회색 계열로 구성해요." },
  { emoji: "🌗", ko: "엘리베이션", en: "Elevation / Shadow", desc: "그림자로 표현하는 '높이'. 그림자가 클수록 화면에서 붕 떠 있는 느낌 — 모달이 카드보다 그림자가 큰 이유예요." },
  { emoji: "⭕", ko: "라운딩", en: "Border Radius", desc: "모서리를 둥글게 깎는 정도. 클수록 부드럽고 귀엽게, 작을수록 진지하고 날카롭게 보여요." },
  { emoji: "✨", ko: "마이크로 인터랙션", en: "Micro-interaction", desc: "버튼을 누르면 살짝 눌리는 효과, 하트가 통 튀는 애니메이션 같은 작은 반응. 앱의 '손맛'을 만들어요." },
  { emoji: "📱", ko: "반응형 디자인", en: "Responsive Design", desc: "화면 크기(폰·태블릿·PC)에 따라 배치가 자동으로 바뀌는 것. 요즘 웹의 기본이에요." },
  { emoji: "🧩", ko: "컴포넌트", en: "Component", desc: "버튼·카드처럼 재사용하는 부품 단위. 이 페이지의 요소 하나하나가 다 컴포넌트예요." },
  { emoji: "🖼️", ko: "히어로 섹션", en: "Hero Section", desc: "사이트 첫 화면의 큼직한 대표 영역. 이 페이지 맨 위 큰 제목 부분이 바로 히어로예요." },
  { emoji: "♿", ko: "접근성", en: "Accessibility (a11y)", desc: "저시력·색약 등 모든 사용자가 쓸 수 있게 만드는 배려. 글자와 배경의 명암 대비가 대표 항목이에요." },
  { emoji: "🧭", ko: "UX / UI", en: "UX / UI", desc: "UI는 '보이는 화면', UX는 '쓰는 경험 전체'. 버튼이 예쁘면 UI, 결제가 3초 만에 끝나면 UX가 좋은 거예요." },
  { emoji: "🎯", ko: "CTA", en: "Call To Action", desc: "'지금 시작하기'처럼 사용자가 눌러줬으면 하는 핵심 버튼. 한 화면에 하나만, 가장 눈에 띄게!" },
];

/* ---------- 유틸 ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast-item";
  t.textContent = msg;
  $("#toasts").appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function copyText(text, label) {
  navigator.clipboard?.writeText(text)
    .then(() => toast(`"${label || text}" 복사 완료! AI에게 붙여넣어 보세요 📋`))
    .catch(() => toast("복사에 실패했어요 😢"));
}

/* ---------- 스타일 피커 ---------- */
const picker = $("#stylePicker");
Object.entries(THEMES).forEach(([key, t]) => {
  const b = document.createElement("button");
  b.className = "style-chip";
  b.dataset.theme = key;
  b.setAttribute("role", "tab");
  b.innerHTML = `<span>${t.emoji} ${t.name}</span><small>${t.en}</small>`;
  b.addEventListener("click", () => setTheme(key));
  picker.appendChild(b);
});

function setTheme(key) {
  const t = THEMES[key];
  document.body.dataset.theme = key;
  $$(".style-chip").forEach(c => c.classList.toggle("is-on", c.dataset.theme === key));
  $("#styleName").textContent = `${t.emoji} ${t.name} (${t.en})`;
  $("#styleDesc").textContent = t.desc;
  $("#styleGood").textContent = t.good;
  $("#styleWarn").textContent = t.warn;
  $("#styleKeys").textContent = t.keys;
  try { localStorage.setItem("ui-dogam-theme", key); } catch (e) {}
}

$("#copyStyle").addEventListener("click", () => {
  const t = THEMES[document.body.dataset.theme];
  copyText(`${t.name} (${t.en})`);
});

let saved = "flat";
try { saved = localStorage.getItem("ui-dogam-theme") || "flat"; } catch (e) {}
const urlTheme = new URLSearchParams(location.search).get("theme");
if (urlTheme) saved = urlTheme;
setTheme(THEMES[saved] ? saved : "flat");

/* ---------- 영어 이름 복사 버튼 ---------- */
$$("[data-copy]").forEach(b =>
  b.addEventListener("click", () => copyText(b.dataset.copy))
);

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
const TAB_TEXTS = [
  "아늑한 재즈가 흐르는 라운지 앱입니다.",
  "⭐⭐⭐⭐⭐ \"매일 밤 틀어놓고 자요\" — 실제 리뷰가 이 자리에 나와요.",
  "Q. 오프라인에서도 되나요? — A. 네, 다운로드한 곡은 오프라인 재생이 돼요."
];
$$("#demoTabs .tab").forEach((tab, i) =>
  tab.addEventListener("click", () => {
    $$("#demoTabs .tab").forEach(t => t.classList.remove("is-on"));
    tab.classList.add("is-on");
    $("#tabPanel").textContent = TAB_TEXTS[i];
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
$("#toastBtn").addEventListener("click", () => toast("🍞 저장되었습니다 — 이게 토스트예요!"));

/* ---------- 모달 ---------- */
const modal = $("#demoModal");
$("#modalBtn").addEventListener("click", () => modal.showModal());
$("#modalCancel").addEventListener("click", () => modal.close());
$("#modalOk").addEventListener("click", () => { modal.close(); toast("삭제되었습니다 (진짜로 지운 건 아니에요 😉)"); });
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ---------- 사전 카드 렌더 ---------- */
function dictCard({ emoji, ko, en, desc }) {
  return `<article class="dict-card">
    <h4><span class="dict-emoji">${emoji}</span>${ko} <button class="en" data-copy="${en}">${en}</button></h4>
    <p>${desc}</p>
  </article>`;
}
$("#styleDict").innerHTML = STYLE_DICT.map(dictCard).join("");
$("#glossaryGrid").innerHTML = GLOSSARY.map(dictCard).join("");
$$("#styleDict [data-copy], #glossaryGrid [data-copy]").forEach(b =>
  b.addEventListener("click", () => copyText(b.dataset.copy))
);
