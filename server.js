// 0) 상단에 필요하면: import express from "express"; import path from "path";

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
