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
  },
  darklux: {
    name: "다크 럭셔리", en: "Dark Luxury", emoji: "🥃",
    desc: "검정 + 금색 + 세리프(장식 있는) 글꼴의 조합. 조용하지만 비싸 보이는 스타일이에요.",
    good: "명품, 위스키·와인, 호텔, 프리미엄 멤버십처럼 '고급'이 곧 메시지인 곳.",
    warn: "금색을 넓게 칠하면 순식간에 촌스러워져요. 금색은 가늘게, 아껴서.",
    keys: "블랙 배경, 골드 포인트, 세리프 글꼴, 넓은 자간, 작은 라운딩"
  },
  pastel: {
    name: "파스텔 소프트", en: "Soft Pastel UI", emoji: "🍑",
    desc: "솜사탕처럼 연한 색과 둥근 모서리로 부드러운 인상을 주는 스타일.",
    good: "육아·웰니스·일기·습관 앱처럼 사용자를 다정하게 감싸야 하는 서비스.",
    warn: "연한 색끼리는 명암 대비가 약해서 글자가 안 보일 수 있어요. 본문 글자는 진하게.",
    keys: "파스텔 톤, 큰 라운딩, 알약 버튼, 은은한 분홍 그림자"
  },
  corporate: {
    name: "코퍼레이트 클린", en: "Corporate Clean", emoji: "💼",
    desc: "파란색 + 흰 배경 + 반듯한 정렬. 신뢰가 생명인 회사들의 정장 같은 스타일이에요.",
    good: "은행·보험·B2B 솔루션, 회사 소개 페이지. '이 회사 믿을 만하네' 느낌이 필요할 때.",
    warn: "개성은 포기하는 선택. 어디서 본 듯한 인상을 피하려면 사진·일러스트 퀄리티로 승부해야 해요.",
    keys: "블루 포인트, 흰 배경, 작은 라운딩, 절제된 그림자, 반듯한 그리드"
  },
  notion: {
    name: "노션 스타일", en: "Notion-style / Friendly Docs", emoji: "📝",
    desc: "흰 종이 위에 글 쓰듯 담백한 스타일. 장식 대신 이모지와 손그림 일러스트로 친근함을 더해요.",
    good: "문서·메모·정리 도구, 개인 블로그, 위키. 콘텐츠가 주인공인 모든 곳.",
    warn: "너무 담백해서 '디자인 안 한 것'처럼 보일 위험. 글꼴과 줄간격이 실력의 전부예요.",
    keys: "흰 배경, 따뜻한 회색, 이모지, 최소한의 테두리, 콘텐츠 중심"
  },
  pixel: {
    name: "레트로 픽셀", en: "Retro Pixel / 8-bit", emoji: "👾",
    desc: "옛날 오락실 게임기 화면 감성. 각진 모서리, 도트 느낌, 계단식 그림자가 특징이에요.",
    good: "인디 게임, 이벤트 페이지, 개발자 포트폴리오. 향수를 자극하고 싶을 때.",
    warn: "긴 글을 읽는 서비스엔 피곤해요. 게임·이벤트처럼 짧고 굵게 쓰는 곳에만.",
    keys: "라운딩 0, 도트 글꼴, 8비트 색 팔레트, 계단식 그림자"
  },
  aurora: {
    name: "오로라 그라데이션", en: "Aurora / Mesh Gradient", emoji: "🌌",
    desc: "여러 색이 오로라처럼 부드럽게 번지는 배경 + 반투명 흰 카드. 요즘 테크 회사 랜딩의 대세예요. (Stripe가 원조 격)",
    good: "스타트업 랜딩 페이지, AI 서비스 소개, 제품 출시 페이지.",
    warn: "색이 3개를 넘으면 산만해져요. 배경이 화려한 만큼 카드와 글자는 담백하게.",
    keys: "메시 그라데이션, 파스텔+비비드 혼합, 반투명 카드, 흰 테두리"
  },
  linear: {
    name: "리니어 스타일", en: "Linear-style", emoji: "🛸",
    desc: "거의 검정에 가까운 배경 + 위에서 내려오는 보랏빛 광채 + 유리 카드. 개발자 도구 스타트업의 교복이에요. (Linear.app이 원조)",
    good: "개발자 도구, SaaS 제품, 기술 스타트업 랜딩. '우리 제품 세련됐다' 느낌.",
    warn: "워낙 유행이라 '또 이 스타일이네' 소리 들을 수 있어요. 디테일(글꼴, 간격)로 차별화해야 해요.",
    keys: "거의 검정 배경, 보라 글로우, 그라데이션 제목, 아주 얇은 테두리"
  },
  y2k: {
    name: "Y2K", en: "Y2K Aesthetic", emoji: "💿",
    desc: "2000년대 초반 감성: 은색 메탈, 광택 버튼, 물방울, 형광 핑크. 싸이월드 시절의 반짝임이 요즘 다시 힙해졌어요.",
    good: "Z세대 타깃 패션·뷰티·음악, 팝업 이벤트, 굿즈 스토어.",
    warn: "광택 효과가 과하면 진짜로 촌스러워져요(의도된 촌스러움과는 달라요). 포인트만 반짝이게.",
    keys: "크롬·메탈 질감, 광택(글로시) 버튼, 형광 핑크+블루, 알약 모양"
  },
  vaporwave: {
    name: "베이퍼웨이브", en: "Vaporwave / Synthwave", emoji: "🌴",
    desc: "80년대 석양, 보라-핑크 그라데이션, 시안색 네온. 네온 사이버펑크의 사촌이지만 더 몽환적이고 복고풍이에요.",
    good: "음악(신스팝·로파이), 파티·페스티벌, 레트로 게임, 아트 프로젝트.",
    warn: "무드가 강해서 기능성 앱엔 부담스러워요. 콘텐츠 무드와 맞을 때만.",
    keys: "석양 그라데이션, 시안+핑크, 이탤릭 세리프, 그리드 지평선, 그리스 조각상 밈"
  },
  frutiger: {
    name: "프루티거 에어로", en: "Frutiger Aero", emoji: "🫧",
    desc: "2000년대 후반 윈도우 비스타 감성: 파란 하늘, 초록 잔디, 유리 광택, 물방울. 최근 '그 시절 미래'로 역주행 중이에요.",
    good: "레트로 감성 프로젝트, 음악·아트, 개인 사이트. 신선한 차별화가 필요할 때.",
    warn: "밈에 가까운 스타일이라 진지한 서비스엔 못 써요. 재미로 쓰는 스타일.",
    keys: "하늘+잔디 그라데이션, 유리 광택, 물방울·비눗방울, 반투명 패널"
  }
};

/* ---------- 스타일 사전 (변신 미지원 스타일 포함) ---------- */
const STYLE_DICT = [
  // 입문~중급: 색·질감·레이아웃으로 구분되는 스타일
  { tier: "입문", emoji: "🌑", ko: "다크 모드", en: "Dark Mode", desc: "어두운 배경 + 밝은 글자 테마. 스타일이라기보다 '모드'지만, 눈의 피로를 줄이고 몰입감을 높여요. 요즘 앱의 필수 옵션." },
  { tier: "입문", emoji: "✏️", ko: "핸드드로운 / 두들", en: "Hand-drawn / Doodle", desc: "손으로 그린 듯한 삐뚤빼뚤 선과 낙서 느낌. 친근하고 인간적인 브랜드(노션 일러스트 등)에 어울려요." },
  { tier: "중급", emoji: "🏺", ko: "스큐어모피즘", en: "Skeuomorphism", desc: "실제 사물을 그대로 본뜬 스타일. 가죽 수첩, 나무 책장 등 초기 아이폰이 대표적. 요즘 레트로 감성으로 부활 중." },
  { tier: "중급", emoji: "🍱", ko: "벤토 그리드", en: "Bento Grid", desc: "일본 도시락처럼 크고 작은 칸을 짜맞춘 레이아웃. 애플 제품 소개 페이지가 대표적. '배치 방식'의 스타일이에요." },
  { tier: "중급", emoji: "🎪", ko: "멤피스 디자인", en: "Memphis Design", desc: "80년대풍 알록달록한 도형·패턴이 통통 튀는 스타일. 유쾌하고 젊은 브랜드에 어울려요." },
  { tier: "중급", emoji: "🇨🇭", ko: "스위스 / 인터내셔널", en: "Swiss / International Style", desc: "격자와 타이포그래피가 주인공인 정갈한 편집 디자인. 잡지·포스터 느낌의 웹사이트에 쓰여요." },
  { tier: "중급", emoji: "🧍", ko: "코퍼레이트 멤피스", en: "Corporate Memphis / Alegria", desc: "팔다리가 길쭉한 납작 사람 일러스트. 페이스북·구글이 유행시킨 그 그림체. 서비스 소개 페이지 단골." },
  { tier: "중급", emoji: "🏗️", ko: "아이소메트릭", en: "Isometric Design", desc: "비스듬히 내려다본 입체 일러스트. 복잡한 서비스 구조를 한 장면으로 보여줄 때 좋아요." },
  { tier: "중급", emoji: "📰", ko: "콜라주 / 스크랩북", en: "Collage / Scrapbook", desc: "찢은 종이, 마스킹 테이프, 스티커를 붙인 듯한 아날로그 감성. 잡지·진(zine) 느낌." },
  { tier: "중급", emoji: "💥", ko: "팝아트 / 코믹", en: "Pop Art / Comic", desc: "만화 망점(할프톤), 말풍선, 굵은 외곽선. 에너지 넘치는 이벤트·엔터테인먼트에 어울려요." },
  { tier: "중급", emoji: "🔺", ko: "바우하우스", en: "Bauhaus / Geometric", desc: "원·삼각형·사각형과 원색만으로 구성하는 기하학 디자인. 미술관·전시·디자인 스튜디오 사이트에." },
  { tier: "중급", emoji: "🥂", ko: "아르데코", en: "Art Deco", desc: "1920년대 황금기 장식 무늬(부채꼴, 대칭 패턴). 개츠비 감성의 고급 이벤트·주얼리에." },
  { tier: "중급", emoji: "🌿", ko: "오가닉 / 어시", en: "Organic / Earthy", desc: "흙·모래색, 종이 질감, 세리프 글꼴. 친환경 브랜드, 카페, 수공예품 스토어의 단골." },
  // 시니어급: 움직임·3D·절제력이 실력을 가르는 영역
  { tier: "시니어", emoji: "📜", ko: "스크롤리텔링", en: "Scrollytelling", desc: "스크롤할수록 이야기가 펼쳐지는 연출. 애플 에어팟 페이지가 교과서. 스크롤 위치와 애니메이션을 초 단위로 설계해야 해요." },
  { tier: "시니어", emoji: "🧊", ko: "3D 인터랙티브", en: "3D / WebGL (Three.js, Spline)", desc: "마우스에 반응하는 진짜 3D 오브젝트. Awwwards 수상작 대부분이 이 계열. 사실상 게임 개발 기술이에요." },
  { tier: "시니어", emoji: "🔠", ko: "키네틱 타이포그래피", en: "Kinetic Typography", desc: "글자가 살아 움직이는 연출. 글자 자체가 그래픽이자 애니메이션이 돼요." },
  { tier: "시니어", emoji: "🫀", ko: "모션 리치 UI", en: "Motion-rich / Micro-interactions", desc: "모든 요소가 자연스러운 물리감으로 반응하는 디자인. 잘하면 명품, 과하면 촌스러움 — 그 경계가 실력이에요." },
  { tier: "시니어", emoji: "🏚️", ko: "브루탈리즘 (원조)", en: "Raw Brutalism", desc: "일부러 규칙을 깨는 디자인. 규칙을 완벽히 아는 사람이 깨야 멋있고, 모르고 깨면 그냥 망한 사이트가 돼요." },
  { tier: "시니어", emoji: "🎠", ko: "맥시멀리즘", en: "Maximalism", desc: "화면을 꽉 채우는 과잉의 미학. 절제의 정반대라서 오히려 최고 난도예요." },
  { tier: "시니어", emoji: "🧪", ko: "애시드 그래픽", en: "Acid Graphics / Anti-design", desc: "형광색, 일그러진 글자, 크롬 스티커. 패션·음악 신에서 유행하는 실험적 스타일." },
  { tier: "시니어", emoji: "🗞️", ko: "에디토리얼 / 매거진", en: "Editorial Design", desc: "잡지처럼 글자 크기·여백·배치만으로 승부. 뉴욕타임스 특집 기사 페이지 같은 것." },
  { tier: "시니어", emoji: "💧", ko: "리퀴드 글래스", en: "Liquid Glass", desc: "애플이 2025년 발표한 차세대 유리 스타일. 유리가 물처럼 굴절되고 흐물거려요. 글래스모피즘의 진화형." },
  { tier: "시니어", emoji: "🪩", ko: "플루언트 디자인", en: "Fluent Design", desc: "마이크로소프트 진영의 규칙. 아크릴 반투명 + 은은한 빛 반사. 윈도우 11이 이거예요." },
  { tier: "시니어", emoji: "🎨", ko: "머티리얼 유", en: "Material You (Dynamic Color)", desc: "사용자 배경화면에서 색을 뽑아 앱 전체 색이 자동으로 바뀌는 시스템. 색이 아니라 '색 생성 규칙'을 설계해요." },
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

/* 스타일별 배경 레시피: 색이 몇 칸이고 어떻게 섞이는지.
   base = 헤더 색을 뽑아올 슬롯 번호 */
const BG_DEFS = {
  flat:      { labels: ["배경"], colors: ["#f6f7f9"], base: 0, build: c => c[0] },
  glass:     { labels: ["빛 1", "빛 2", "빛 3", "바탕"], colors: ["#a855f7", "#22d3ee", "#ec4899", "#131033"], base: 3,
    build: c => `radial-gradient(900px 600px at 12% -5%, ${rgba(c[0], .55)}, transparent 60%),radial-gradient(800px 600px at 88% 10%, ${rgba(c[1], .4)}, transparent 55%),radial-gradient(900px 700px at 50% 110%, ${rgba(c[2], .35)}, transparent 60%),${c[3]}` },
  neu:       { labels: ["배경"], colors: ["#e3e8f0"], base: 0, build: c => c[0] },
  clay:      { labels: ["색 1", "색 2", "색 3"], colors: ["#fdf1f7", "#f0edff", "#e8f6ff"], base: 0,
    build: c => `linear-gradient(160deg, ${c[0]} 0%, ${c[1]} 55%, ${c[2]} 100%)` },
  material:  { labels: ["배경"], colors: ["#fdf8fd"], base: 0, build: c => c[0] },
  neon:      { labels: ["글로우", "바탕"], colors: ["#ff2ec4", "#060611"], base: 1,
    build: c => `linear-gradient(rgba(0,229,255,.045) 1px, transparent 1px),linear-gradient(90deg, rgba(0,229,255,.045) 1px, transparent 1px),radial-gradient(800px 500px at 80% -10%, ${rgba(c[0], .16)}, transparent 60%),${c[1]}` },
  brutal:    { labels: ["배경"], colors: ["#f6efdf"], base: 0, build: c => c[0] },
  darklux:   { labels: ["윗빛", "바탕"], colors: ["#d4af37", "#0d0c09"], base: 1,
    build: c => `radial-gradient(900px 500px at 50% -10%, ${rgba(c[0], .08)}, transparent 60%), ${c[1]}` },
  pastel:    { labels: ["색 1", "색 2", "색 3"], colors: ["#fff5f7", "#f2fbf7", "#f3f4ff"], base: 0,
    build: c => `linear-gradient(150deg, ${c[0]} 0%, ${c[1]} 50%, ${c[2]} 100%)` },
  corporate: { labels: ["배경"], colors: ["#f4f7fb"], base: 0, build: c => c[0] },
  notion:    { labels: ["배경"], colors: ["#ffffff"], base: 0, build: c => c[0] },
  pixel:     { labels: ["배경"], colors: ["#1a1c2c"], base: 0, build: c => c[0] },
  aurora:    { labels: ["빛 1", "빛 2", "빛 3", "바탕"], colors: ["#7dc8ff", "#ff96dc", "#96ffd2", "#f5f3ff"], base: 3,
    build: c => `radial-gradient(1000px 700px at 15% -10%, ${rgba(c[0], .5)}, transparent 60%),radial-gradient(900px 650px at 90% 5%, ${rgba(c[1], .45)}, transparent 55%),radial-gradient(1000px 800px at 50% 115%, ${rgba(c[2], .45)}, transparent 60%),${c[3]}` },
  linear:    { labels: ["글로우", "바탕"], colors: ["#5e6ad2", "#08090c"], base: 1,
    build: c => `radial-gradient(700px 400px at 50% -10%, ${rgba(c[0], .28)}, transparent 65%), ${c[1]}` },
  y2k:       { labels: ["색 1", "색 2", "색 3"], colors: ["#dfe9f8", "#f3ddf3", "#d6e6ff"], base: 0,
    build: c => `linear-gradient(135deg, ${c[0]} 0%, ${c[1]} 45%, ${c[2]} 100%)` },
  vaporwave: { labels: ["밤하늘", "보라", "자홍", "노을"], colors: ["#16043a", "#3c0d63", "#a3319f", "#ff8ad8"], base: 0,
    build: c => `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 45%, ${c[2]} 85%, ${c[3]} 130%)` },
  frutiger:  { labels: ["하늘", "연하늘", "연둣빛", "잔디"], colors: ["#6fc3f7", "#b8e6ff", "#d9f3e4", "#9fdc8f"], base: 0,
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

function applyAccents() {
  accentStyleTag.textContent =
    Object.entries(customAccents).map(([k, v]) => accentCss(k, v)).join("\n") + "\n" +
    Object.entries(customBgs).map(([k, v]) => bgCss(k, v)).join("\n");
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
  $("#bgPicks").innerHTML = def.labels.map((label, i) =>
    `<span class="bg-slot"><input type="color" data-slot="${i}" value="${colors[i]}"><small>${label}</small></span>`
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
  toast("이 스타일의 기본색으로 되돌렸어요 🎨");
});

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
  applyAccents();
  syncColorPickers();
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
if (!THEMES[saved]) saved = "flat";
if (urlAccent && /^[0-9a-fA-F]{6}$/.test(urlAccent)) customAccents[saved] = "#" + urlAccent;
const urlBg = new URLSearchParams(location.search).get("bg");
if (urlBg) {
  const parts = urlBg.split("-").filter(h => /^[0-9a-fA-F]{6}$/.test(h)).map(h => "#" + h);
  if (parts.length) customBgs[saved] = BG_DEFS[saved].colors.map((c, i) => parts[i] || c);
}
setTheme(saved);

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
const TIER_CLASS = { "입문": "badge-ok", "중급": "badge-warn", "시니어": "badge-danger" };
function dictCard({ tier, emoji, ko, en, desc }) {
  const tierBadge = tier ? `<span class="badge ${TIER_CLASS[tier]}">${tier}</span>` : "";
  return `<article class="dict-card">
    <h4><span class="dict-emoji">${emoji}</span>${ko} ${tierBadge}</h4>
    <p class="dict-en-row"><button class="en" data-copy="${en}">${en}</button></p>
    <p>${desc}</p>
  </article>`;
}
$("#styleDict").innerHTML = STYLE_DICT.map(dictCard).join("");
$("#glossaryGrid").innerHTML = GLOSSARY.map(dictCard).join("");
$$("#styleDict [data-copy], #glossaryGrid [data-copy]").forEach(b =>
  b.addEventListener("click", () => copyText(b.dataset.copy))
);

/* ============================================================
   믹스 & 매치 실험실 (Playground)
   배경 테마 1개 + 요소별 테마를 섞어 한 화면에서 미리보기
   ============================================================ */

/* {N}은 렌더링 때 항목 번호로 바뀜 (라디오 그룹이 서로 안 섞이게) */
const PG_ELEMENTS = {
  button:   { ko: "버튼", en: "Button", html: `<button class="btn btn-primary">주요 버튼</button><button class="btn btn-secondary">보조 버튼</button>` },
  toggle:   { ko: "토글 스위치", en: "Toggle Switch", html: `<label class="toggle-row"><span>알림 받기</span><input type="checkbox" class="toggle" checked><i></i></label>` },
  checkbox: { ko: "체크박스", en: "Checkbox", html: `<label class="check"><input type="checkbox" checked><i></i>약관 동의</label><label class="check"><input type="checkbox"><i></i>알림 수신</label>` },
  radio:    { ko: "라디오 버튼", en: "Radio Button", html: `<label class="radio"><input type="radio" name="pg-r{N}" checked><i></i>무료 플랜</label><label class="radio"><input type="radio" name="pg-r{N}"><i></i>프로 플랜</label>` },
  slider:   { ko: "슬라이더", en: "Slider", html: `<div class="slider-row" style="min-width:200px"><span>🔊</span><input type="range" class="slider" min="0" max="100" value="60" style="--fill:60%"></div>` },
  stepper:  { ko: "스테퍼", en: "Stepper", html: `<div class="stepper"><button class="step-btn" data-step="-1">−</button><span class="step-val">2</span><button class="step-btn" data-step="1">+</button></div>` },
  seg:      { ko: "세그먼티드 컨트롤", en: "Segmented Control", html: `<div class="seg"><label><input type="radio" name="pg-s{N}" checked><span>일간</span></label><label><input type="radio" name="pg-s{N}"><span>주간</span></label><label><input type="radio" name="pg-s{N}"><span>월간</span></label></div>` },
  textfield:{ ko: "텍스트 필드", en: "Text Field", html: `<div class="field" style="min-width:200px"><label>이메일</label><input type="email" class="input" placeholder="you@example.com"></div>` },
  dropdown: { ko: "드롭다운", en: "Dropdown", html: `<details class="dd"><summary>정렬: <b>인기순</b></summary><ul><li class="dd-item is-on">인기순</li><li class="dd-item">최신순</li><li class="dd-item">낮은 가격순</li></ul></details>` },
  search:   { ko: "검색바", en: "Search Bar", html: `<div class="search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="검색…"><kbd>⌘K</kbd></div>` },
  rating:   { ko: "별점", en: "Rating", html: `<div class="rating"><button class="is-on">★</button><button class="is-on">★</button><button class="is-on">★</button><button>★</button><button>★</button><span class="rating-txt">3 / 5</span></div>` },
  card:     { ko: "카드", en: "Card", html: `<div class="card"><div class="card-img">🌃</div><div class="card-body"><h4>미드나잇 재즈</h4><p>비 오는 밤의 부드러운 재즈.</p><div class="card-foot"><span class="badge badge-accent">LIVE</span><button class="btn btn-primary btn-sm">듣기</button></div></div></div>` },
  badge:    { ko: "배지", en: "Badge", html: `<span class="badge badge-accent">NEW</span><span class="badge badge-ok">완료</span><span class="badge badge-danger">SALE</span>` },
  chip:     { ko: "칩", en: "Chip", html: `<button class="chip is-on">#전체</button><button class="chip">#재즈</button><button class="chip">#로파이</button>` },
  avatar:   { ko: "아바타", en: "Avatar", html: `<div class="av-stack"><span class="avatar av-1">A</span><span class="avatar av-2">B</span><span class="avatar av-3">C</span><span class="avatar av-more">+5</span></div>` },
  table:    { ko: "테이블", en: "Table", wide: true, html: `<table class="table"><thead><tr><th>곡명</th><th>길이</th><th>상태</th></tr></thead><tbody><tr><td>Rainy Night</td><td>3:42</td><td><span class="badge badge-ok">공개</span></td></tr><tr><td>City Lights</td><td>4:15</td><td><span class="badge badge-warn">검토중</span></td></tr></tbody></table>` },
  accordion:{ ko: "아코디언", en: "Accordion", html: `<details class="acc" style="min-width:240px" open><summary>환불은 어떻게 하나요?</summary><p>구매 후 7일 이내에 신청할 수 있어요.</p></details>` },
  progress: { ko: "프로그레스 바", en: "Progress Bar", html: `<div class="progress" style="min-width:200px"><i style="width:65%"></i></div>` },
  spinner:  { ko: "스피너", en: "Spinner", html: `<span class="spinner"></span>` },
  alert:    { ko: "알림 배너", en: "Alert Banner", wide: true, html: `<div class="alert alert-info">ℹ️ 새 버전이 나왔어요.</div>` },
  pager:    { ko: "페이지네이션", en: "Pagination", html: `<nav class="pager"><button>‹</button><button>1</button><button class="is-on">2</button><button>3</button><button>›</button></nav>` },
  stat:     { ko: "통계 카드", en: "Stat Card", html: `<div class="stat"><small>이번 달 방문자</small><b>12,480</b><span class="stat-up">▲ 18%</span></div>` },
  textarea: { ko: "텍스트 영역", en: "Textarea", html: `<div class="field" style="min-width:220px"><label>후기 남기기</label><textarea class="input" rows="2" placeholder="어떤 점이 좋았나요?"></textarea></div>` },
  datepicker:{ ko: "날짜 선택", en: "Date Picker", html: `<div class="field"><label>체크인 날짜</label><input type="date" class="input" value="2026-07-07"></div>` },
  upload:   { ko: "파일 업로드", en: "File Upload", html: `<label class="dropzone" style="min-width:220px"><span class="dz-icon">📂</span><span><b>클릭</b>하거나 끌어다 놓기</span><small>PNG, JPG — 최대 10MB</small></label>` },
  navbar:   { ko: "내비게이션 바", en: "Navigation Bar", wide: true, html: `<div class="mock-navbar"><b class="mock-logo">◆ Logo</b><nav><a class="is-on">홈</a><a>제품</a><a>가격</a></nav><button class="btn btn-primary btn-sm">시작하기</button></div>` },
  tabs:     { ko: "탭", en: "Tabs", html: `<div style="min-width:220px"><div class="tabs"><button class="tab is-on">소개</button><button class="tab">리뷰</button><button class="tab">Q&A</button></div></div>` },
  crumb:    { ko: "브레드크럼", en: "Breadcrumb", html: `<nav class="crumb"><a>홈</a><i>›</i><a>아우터</a><i>›</i><b>코트</b></nav>` },
  tabbar:   { ko: "하단 탭바", en: "Bottom Tab Bar", html: `<div class="mock-tabbar" style="min-width:260px"><button class="is-on"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z"/></svg><span>홈</span></button><button><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>검색</span></button><button><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/></svg><span>마이</span></button></div>` },
  drawer:   { ko: "드로어", en: "Drawer / Side Menu", wide: true, html: `<div class="mock-drawer-stage"><div class="mock-drawer"><b>☰ 메뉴</b><a class="is-on">📊 대시보드</a><a>📁 내 파일</a><a>⚙️ 설정</a></div><div class="mock-drawer-body"><div class="sk-line" style="width:80%"></div><div class="sk-line" style="width:60%"></div></div></div>` },
  tooltip:  { ko: "툴팁", en: "Tooltip", html: `<button class="btn btn-secondary tip" data-tip="말풍선 설명이에요!">마우스를 올려보세요</button>` },
  carousel: { ko: "캐러셀", en: "Carousel", html: `<div class="carousel" style="width:280px"><div class="car-track"><div class="car-slide">🌆 배너 1</div><div class="car-slide">🎺 배너 2</div><div class="car-slide">🌙 배너 3</div></div><button class="car-btn car-prev">‹</button><button class="car-btn car-next">›</button><div class="car-dots"><i class="is-on"></i><i></i><i></i></div></div>` },
  timeline: { ko: "타임라인", en: "Timeline", html: `<ol class="timeline" style="min-width:200px"><li class="is-done"><b>주문 완료</b><span>7월 5일</span></li><li class="is-now"><b>배송 중</b><span>오늘</span></li><li><b>배송 완료</b><span>예정</span></li></ol>` },
  empty:    { ko: "빈 상태", en: "Empty State", html: `<div class="empty"><span class="empty-icon">🗂️</span><b>아직 저장한 곡이 없어요</b><p>♥를 눌러 목록을 만들어보세요.</p><button class="btn btn-primary btn-sm">둘러보기</button></div>` },
  skeleton: { ko: "스켈레톤", en: "Skeleton", html: `<div class="sk-card" style="min-width:220px"><div class="sk-avatar"></div><div class="sk-lines"><div class="sk-line" style="width:70%"></div><div class="sk-line" style="width:45%"></div></div></div>` },
  toastEl:  { ko: "토스트", en: "Toast", html: `<div class="toast-item" style="animation:none">🍞 저장되었습니다</div>` },
};

/* 사용자 예시 그대로 기본 조합: 글래스 배경 + 뉴모피즘 버튼·스테퍼 + 브루탈 드롭다운 */
let pgBg = "glass";
let pgItems = [
  { el: "button", theme: "neu" },
  { el: "stepper", theme: "neu" },
  { el: "dropdown", theme: "brutal" },
];
try {
  const savedPg = JSON.parse(localStorage.getItem("ui-dogam-pg") || "null");
  if (savedPg && THEMES[savedPg.bg] && Array.isArray(savedPg.items)) {
    pgBg = savedPg.bg;
    pgItems = savedPg.items.filter(i => PG_ELEMENTS[i.el] && THEMES[i.theme]);
  }
} catch (e) {}
if (new URLSearchParams(location.search).get("pgdemo")) {
  pgBg = "aurora";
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

Object.entries(THEMES).forEach(([key, t]) => {
  pgBgSel.insertAdjacentHTML("beforeend", `<option value="${key}">${t.emoji} ${t.name}</option>`);
  pgThemeSel.insertAdjacentHTML("beforeend", `<option value="${key}">${t.emoji} ${t.name}</option>`);
});
Object.entries(PG_ELEMENTS).forEach(([key, e]) => {
  pgElSel.insertAdjacentHTML("beforeend", `<option value="${key}">${e.ko} (${e.en})</option>`);
});
pgBgSel.value = pgBg;

function pgSave() {
  try { localStorage.setItem("ui-dogam-pg", JSON.stringify({ bg: pgBg, items: pgItems })); } catch (e) {}
}

function pgRender() {
  pgCanvas.dataset.theme = pgBg;
  if (!pgItems.length) {
    pgCanvas.innerHTML = `<div class="pg-empty"><b>아직 올린 요소가 없어요</b><span>위에서 요소와 스타일을 고르고 "추가"를 눌러보세요.</span></div>`;
  } else {
    pgCanvas.innerHTML = pgItems.map((item, i) => {
      const el = PG_ELEMENTS[item.el], t = THEMES[item.theme];
      return `<div class="pg-el${el.wide ? " pg-el-wide" : ""}" data-theme="${item.theme}" data-i="${i}">
        <span class="pg-tag">${t.emoji} ${t.name} · ${el.ko}</span>
        <button class="pg-handle" title="끌어서 순서 바꾸기">⠿</button>
        <button class="pg-x" data-i="${i}" title="빼기">✕</button>
        <div class="pg-el-body" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${el.html.replaceAll("{N}", i)}</div>
      </div>`;
    }).join("");
  }
  $("#pgChips").innerHTML = pgItems.map((item, i) =>
    `<span class="pg-chip">${THEMES[item.theme].emoji} ${THEMES[item.theme].name} ${PG_ELEMENTS[item.el].ko}<button data-i="${i}" title="빼기">✕</button></span>`
  ).join("");
  pgSave();
}

$("#pgAdd").addEventListener("click", () => {
  pgItems.push({ el: pgElSel.value, theme: pgThemeSel.value });
  pgRender();
});
pgBgSel.addEventListener("change", () => { pgBg = pgBgSel.value; pgRender(); });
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
    tab.parentElement.querySelectorAll(".tab").forEach(t => t.classList.remove("is-on"));
    tab.classList.add("is-on");
    return;
  }
  const carBtn = e.target.closest(".car-btn");
  if (carBtn) {
    const car = carBtn.closest(".carousel");
    const track = car.querySelector(".car-track");
    const n = track.children.length;
    const cur = Number(car.dataset.i || 0);
    const next = (cur + (carBtn.classList.contains("car-next") ? 1 : -1) + n) % n;
    car.dataset.i = next;
    track.style.transform = `translateX(-${next * 100}%)`;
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
  const bg = THEMES[pgBg];
  const lines = [
    "[UI 도감 레시피]",
    `배경: ${bg.name} (${bg.en})`,
    ...pgItems.map(item => `- ${PG_ELEMENTS[item.el].ko} (${PG_ELEMENTS[item.el].en}) — ${THEMES[item.theme].name} (${THEMES[item.theme].en}) 스타일`),
    "이 조합대로 화면을 만들어줘."
  ];
  navigator.clipboard?.writeText(lines.join("\n"))
    .then(() => toast("레시피 복사 완료! AI에게 붙여넣어 보세요 📋"))
    .catch(() => toast("복사에 실패했어요 😢"));
});

pgRender();
