// 0) 상단에 필요하면: import express from "express"; import path from "path";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use("/public", express.static(path.join(__dirname, "public")));

const BRAND = {
  name: "BitBack",
  // 랜딩 페이지 톤에 맞춘 팔레트 (원하면 theme.css 변수만 바꾸면 됨)
  colors: {
    bg: "#0b1220",
    card: "#0f172a",
    text: "#e6eefc",
    sub: "#96a7c6",
    primary: "#3b82f6",
    accent: "#22d3ee",
    border: "#1f2a44"
  },
  font: "Pretendard, Inter, system-ui, -apple-system, Segoe UI, Roboto, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
};

// 공통 변수 전달
app.use((req, res, next) => {
  res.locals.BRAND = BRAND;
  res.locals.path = req.path;
  next();
});

// 홈(이미 운영중이면 생략)
app.get("/", (_, res) => res.render("blog-index", {
  posts: SAMPLE_POSTS,  // 임시로 블로그 리스트를 홈에 보여줌(원하면 제거)
  title: "BitBack – 블로그"
}));

// 페이지
app.get("/privacy", (_, res) => res.render("privacy", { title: "개인정보 보호정책" }));
app.get("/terms",   (_, res) => res.render("terms",   { title: "이용 약관" }));

// 도움말 인덱스 + 탭
app.get("/help", (_, res) => res.render("help-index", {
  title: "도움말",
  tabs: HELP_TABS
}));
app.get("/help/:slug", (req, res) => {
  const a = HELP_ARTICLES[req.params.slug];
  if (!a) return res.status(404).send("Not Found");
  res.render("help-article", { title: `도움말 – ${a.title}`, article: a, tabs: HELP_TABS });
});

// 블로그
const SAMPLE_POSTS = [
  { slug: "sample-post", title: "BitBack이 무엇이고 어떻게 돈을 벌까?", tag: "공지", date: "2025-08-17" },
  { slug: "rewards-card", title: "카드 연동 리워드: 시작 가이드", tag: "가이드", date: "2025-08-12" },
];
app.get("/blog", (_, res) => res.render("blog-index", { title: "블로그", posts: SAMPLE_POSTS }));
app.get("/blog/:slug", (req, res) => {
  const p = SAMPLE_POSTS.find(x => x.slug === req.params.slug);
  if (!p) return res.status(404).send("Not Found");
  res.render("blog-post", { title: p.title, post: p });
});

// 헬스체크
app.get("/api/health", (_, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));

// ----- 더미 데이터 -----
const HELP_TABS = [
  { slug: "desktop", name: "데스크톱" },
  { slug: "mobile",  name: "이동하는" },
  { slug: "bitcoin", name: "비트코인" },
  { slug: "card-boost", name: "카드 부스트" }
];

const HELP_ARTICLES = {
  "desktop": {
    title: "데스크톱 시작하기",
    blocks: [
      { type: "h2", text: "개요" },
      { type: "p",  text: "브라우저 확장 프로그램 설치 → 상점 방문 → 결제 완료 후 리워드 적립 흐름을 설명합니다." },
      { type: "h2", text: "지원 브라우저" },
      { type: "ul", items: ["Chrome", "Edge", "Brave", "Whale(테스트)"] },
      { type: "h2", text: "자주 묻는 질문" },
      { type: "faq", items: [
        ["확장이 켜졌는지 어떻게 확인하나요?", "우측 상단 BitBack 아이콘이 파란색이면 활성화된 상태입니다."],
        ["보상은 언제 적립되나요?", "일반적으로 12~72시간 내 추적되어 내역에 보입니다."]
      ]}
    ]
  },
  "mobile": {
    title: "모바일 앱 · 프로필 · 출금",
    blocks: [
      { type: "h2", text: "Android / iOS 설치" },
      { type: "p",  text: "스토어에서 BitBack 앱을 설치하고 로그인합니다. Daily Stack과 출금 기능은 앱에서 제공합니다." },
      { type: "h2", text: "출금(비트코인 또는 현금)" },
      { type: "ol", items: ["앱에서 지갑 주소 등록", "최소 출금 한도 충족", "2FA 확인", "출금 요청"] }
    ]
  },
  "bitcoin": {
    title: "비트코인 기본 이해",
    blocks: [
      { type: "h2", text: "왜 비트코인인가?" },
      { type: "p",  text: "검열저항성과 희소성, 개방형 네트워크라는 장점을 쉽고 짧게 설명합니다." },
      { type: "h2", text: "사토시/사츠란?" },
      { type: "p",  text: "1 BTC = 100,000,000 sats. BitBack은 사츠 단위로 적립을 표시할 수 있습니다." }
    ]
  },
  "card-boost": {
    title: "카드 부스트 사용 가이드",
    blocks: [
      { type: "h2", text: "개요" },
      { type: "p",  text: "제휴 카드에 추가 캐시백/비트코인 보상을 얹는 기능입니다. 구매 전 활성화해야 합니다." },
      { type: "h2", text: "보상 반영 시점" },
      { type: "p",  text: "보통 12~72시간 내 활동 내역에 생성, 3~30일 내 사용 가능한 적립으로 전환됩니다." }
    ]
  }
};

const affiliateMap: Record<string, { base: string; sub: string }> = {
  cvs:       { base: "https://impact.com/click?offer=cvs",          sub: "subId" },
  faherty:   { base: "https://impact.com/click?offer=faherty",      sub: "subId" },
  groupon:   { base: "https://linkprice.com/click?offer=groupon",   sub: "sid"   },
  adidas:    { base: "https://linkprice.com/click?offer=adidas",    sub: "sid"   },
  priceline: { base: "https://rakuten.com/click?offer=priceline",   sub: "u1"    },
  rentalcars:{ base: "https://cj.com/click?offer=rentalcars",       sub: "sid"   },
  officedepot:{base: "https://impact.com/click?offer=officedepot",  sub: "subId" },
  // …여기에 계속 추가
};

app.get("/go/:id", (req, res) => {
  const id = String(req.params.id || "").toLowerCase();
  const aff = affiliateMap[id];
  if (!aff) return res.status(404).send("Unknown brand");

  // 유저 식별값(없으면 anon). 로그인 쓰면 userId로 대체.
  const user = (req.query.user as string) || "anon";
  const subId = encodeURIComponent(`${user}:${Date.now()}`);

  // 원 링크에 추적 파라미터 붙이기
  const joiner = aff.base.includes("?") ? "&" : "?";
  const url = `${aff.base}${joiner}${aff.sub}=${subId}&utm_source=bitback&utm_medium=aff&utm_campaign=${id}`;

  // 콘솔 로그(나중에 DB 저장 가능)
  console.log("[AFF-CLICK]", { id, user, ua: req.headers["user-agent"] });

  return res.redirect(302, url);
});
