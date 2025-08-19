// server/routes.ts
import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { isAuthenticated } from "./replitAuth";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 이 함수 안에서 라우트를 전부 등록하고,
 * 마지막에 HTTP 서버를 만들어서 index.ts로 돌려줍니다.
 */
export async function registerRoutes(app: Express): Promise<Server> {
  // 1) /store, /stores → public/store.html 보여주기
  app.get(["/store", "/stores"], (_req: Request, res: Response) => {
    res.sendFile(path.resolve(__dirname, "../public/store.html"));
  });

  // 2) 제휴 리디렉트: /go/:id
  //    (Impact/LinkPrice/Rakuten 등 네트워크별 sub 파라미터 다르게 지원)
  const affiliateMap: Record<string, { base: string; sub: string }> = {
    cvs:        { base: "https://impact.com/click?offer=cvs",         sub: "subId" },
    faherty:    { base: "https://impact.com/click?offer=faherty",     sub: "subId" },
    groupon:    { base: "https://linkprice.com/click?offer=groupon",  sub: "sid"   },
    adidas:     { base: "https://linkprice.com/click?offer=adidas",   sub: "sid"   },
    priceline:  { base: "https://rakuten.com/click?offer=priceline",  sub: "u1"    },
    rentalcars: { base: "https://cj.com/click?offer=rentalcars",      sub: "sid"   },
    officedepot:{ base: "https://impact.com/click?offer=officedepot", sub: "subId" },
    // 필요 브랜드 계속 추가
  };

  app.get("/go/:id", (req: Request, res: Response) => {
    const id = String(req.params.id || "").toLowerCase();
    const aff = affiliateMap[id];
    if (!aff) return res.status(404).send("Unknown brand");

    // 유저 식별자(로그인 붙이면 userId로 교체)
    const user = (req.query.user as string) || "anon";
    const subId = encodeURIComponent(`${user}:${Date.now()}`);

    const joiner = aff.base.includes("?") ? "&" : "?";
    const url = `${aff.base}${joiner}${aff.sub}=${subId}` +
                `&utm_source=bitback&utm_medium=aff&utm_campaign=${id}`;

    console.log("[AFF-CLICK]", { id, user, ua: req.headers["user-agent"] });
    return res.redirect(302, url);
  });

  // User authentication API
  app.get("/api/auth/user", (req: Request, res: Response) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    
    const user = req.user as any;
    res.json({
      id: user.claims?.sub,
      email: user.claims?.email,
      firstName: user.claims?.first_name,
      lastName: user.claims?.last_name,
      profileImageUrl: user.claims?.profile_image_url,
      isAuthenticated: true
    });
  });

  // Demo login endpoint for testing (creates a session without full OAuth)
  app.post("/api/demo-login", (req: Request, res: Response) => {
    // Create a mock user session for testing
    const mockUser = {
      claims: {
        sub: "demo-user-123",
        email: "demo@bitback.com", 
        first_name: "Demo",
        last_name: "User",
        profile_image_url: null
      },
      access_token: "demo-token",
      expires_at: Math.floor(Date.now() / 1000) + 3600 // 1 hour from now
    };
    
    req.login(mockUser, (err) => {
      if (err) {
        return res.status(500).json({ error: "Login failed" });
      }
      res.json({ success: true, redirectTo: "/dashboard" });
    });
  });

  // Sample API for testing - user stats
  app.get("/api/user/stats", isAuthenticated, (_req: Request, res: Response) => {
    res.json({
      totalEarnings: "12.50",
      monthlyEarnings: "4.25",
      transactionCount: 8
    });
  });

  // Sample API for featured stores
  app.get("/api/stores/featured", (_req: Request, res: Response) => {
    res.json([
      { id: "amazon", name: "Amazon", cashback: "2%", logo: "https://logo.clearbit.com/amazon.com" },
      { id: "target", name: "Target", cashback: "5%", logo: "https://logo.clearbit.com/target.com" },
      { id: "bestbuy", name: "Best Buy", cashback: "3%", logo: "https://logo.clearbit.com/bestbuy.com" }
    ]);
  });

  // Daily stack API
  app.get("/api/daily-stack", isAuthenticated, (_req: Request, res: Response) => {
    res.json({
      canPlay: true,
      amount: 0,
      hasPlayed: false
    });
  });

  // Transactions API
  app.get("/api/transactions", isAuthenticated, (_req: Request, res: Response) => {
    res.json([
      {
        id: "1",
        type: "cashback",
        amount: "2.50",
        status: "completed",
        date: new Date().toISOString(),
        description: "Amazon purchase"
      }
    ]);
  });

  // (옵션) 샘플 API — 프론트에서 /api/brands로 불러오고 싶을 때 사용
  app.get("/api/brands", (_req: Request, res: Response) => {
    res.json({
      data: [
        { id:"cvs", name:"CVS", countryCode:"US", minPrice:6.9,  rewardBps:200, logo:"https://logo.clearbit.com/cvs.com",  tags:["헬스","약국"], type:"AFFILIATE" },
        { id:"faherty", name:"파허티", countryCode:"US", minPrice:29, rewardBps:300, logo:"https://logo.clearbit.com/fahertybrand.com", tags:["패션"], type:"AFFILIATE" },
        { id:"groupon", name:"그루폰", countryCode:"US", minPrice:5.5, rewardBps:650, logo:"https://logo.clearbit.com/groupon.com", tags:["딜"], type:"AFFILIATE" },
        { id:"adidas", name:"아디다스", countryCode:"KR", minPrice:19000, rewardBps:500, logo:"https://logo.clearbit.com/adidas.com", tags:["스포츠"], type:"AFFILIATE" },
      ],
    });
  });

  // 마지막: HTTP 서버 만들어서 리턴( index.ts 에서 listen 함 )
  const server = createServer(app);
  return server;
}
