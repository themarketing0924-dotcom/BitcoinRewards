import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/* ───── 언어 정규화 & SNS 라벨 ───── */
const normalizeLang = (raw?: string) => {
  const s = (raw || "").toLowerCase();
  const ls = (localStorage.getItem("lang") || "").toLowerCase();
  if (!s && ls) return ls || "en";
  const v = s || "en";
  if (v.startsWith("zh")) return "zh";
  if (v.startsWith("pt")) return "pt";
  if (v.startsWith("en")) return "en";
  if (v.startsWith("ko")) return "ko";
  if (v.startsWith("ja")) return "ja";
  if (v.startsWith("es")) return "es";
  if (v.startsWith("fr")) return "fr";
  if (v.startsWith("de")) return "de";
  if (v.startsWith("ru")) return "ru";
  if (v.startsWith("ar")) return "ar";
  if (v.startsWith("it")) return "it";
  if (v.startsWith("nl")) return "nl";
  return "en";
};

const SNS_TEXT: Record<
  string,
  { kakao: string; naver: string; google: string; facebook: string; apple: string }
> = {
  en: { kakao: "Continue with Kakao", naver: "Continue with Naver", google: "Continue with Google", facebook: "Continue with Facebook", apple: "Continue with Apple" },
  ko: { kakao: "카카오로 계속하기", naver: "네이버로 계속하기", google: "Google로 계속하기", facebook: "Facebook으로 계속하기", apple: "Apple로 계속하기" },
  ja: { kakao: "Kakaoで続ける", naver: "Naverで続ける", google: "Googleで続ける", facebook: "Facebookで続ける", apple: "Appleで続ける" },
  zh: { kakao: "使用Kakao继续", naver: "使用Naver继续", google: "使用Google继续", facebook: "使用Facebook继续", apple: "使用Apple继续" },
};

/* ───── 유틸 훅 ───── */
function useLangCode(i18nLang: string) {
  return useMemo(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang") || undefined;
    const raw = fromUrl || i18nLang || navigator.language;
    const norm = normalizeLang(raw);
    localStorage.setItem("lang", norm);
    document.documentElement.lang = norm;
    document.documentElement.dir = norm === "ar" ? "rtl" : "ltr";
    return norm as keyof typeof SNS_TEXT;
  }, [i18nLang, window.location.search]);
}

const getInitialTab = () => {
  const p = new URLSearchParams(window.location.search).get("tab");
  return p === "signin" ? "signin" : "signup"; // 기본: signup
};

/* ───── 페이지 ───── */
export default function LoginPage() {
  const { t, i18n } = useTranslation();
  const lang = useLangCode(i18n.language);
  const L = SNS_TEXT[lang] || SNS_TEXT.en;

  const [activeTab, setActiveTab] = useState<"signup" | "signin">(getInitialTab());

  // 로그인 상태
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // URL ?lang 있으면 i18n 동기화
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl) {
      const norm = normalizeLang(fromUrl);
      if (i18n.language !== norm) i18n.changeLanguage(norm);
    }
  }, [i18n]);

  // 탭 바뀌면 URL도 동기화 (뒤로가기/공유 안정)
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("tab", activeTab);
    window.history.replaceState(null, "", url.toString());
  }, [activeTab]);

  // 비번 로그인(백엔드 연동 지점)
  const handlePasswordLogin = async () => {
    setErr("");
    if (!email.trim() || !pw.trim()) {
      setErr(t("login.fillAll", "이메일과 비밀번호를 입력하세요."));
      return;
    }
    try {
      setLoading(true);
      // TODO: 실제 API 호출로 교체
      // const res = await fetch("/api/auth/login", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ email, password: pw, remember }) });
      // if (!res.ok) throw new Error("LOGIN_FAILED");
      // window.location.href = "/";

      setTimeout(() => (window.location.href = "/"), 500); // 데모 동작
    } catch (e) {
      setErr(t("login.failed", "로그인에 실패했습니다. 다시 시도해 주세요."));
    } finally {
      setLoading(false);
    }
  };

  const handleSocial = (provider: "kakao" | "naver" | "google") => {
    // TODO: Implement social login
    console.log(`Social login with ${provider}`);
    // Example: window.location.href = `/api/auth/${provider}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold">{t("login.title", "Welcome")}</h1>
            <p className="text-gray-600">{t("login.subtitle", "Sign in to your account")}</p>
          </div>

          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "signup" | "signin")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signup">{t("login.signup", "Sign Up")}</TabsTrigger>
              <TabsTrigger value="signin">{t("login.signin", "Sign In")}</TabsTrigger>
            </TabsList>

            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder={t("login.email", "Email")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-email"
                />
                <Input
                  type={showPw ? "text" : "password"}
                  placeholder={t("login.password", "Password")}
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  data-testid="input-password"
                />
              </div>
              
              {err && <p className="text-red-500 text-sm">{err}</p>}
              
              <Button 
                className="w-full" 
                onClick={handlePasswordLogin} 
                disabled={loading}
                data-testid="button-signup"
              >
                {loading ? t("login.loading", "Loading...") : t("login.signup", "Sign Up")}
              </Button>
            </TabsContent>

            <TabsContent value="signin" className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder={t("login.email", "Email")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-email"
                />
                <Input
                  type={showPw ? "text" : "password"}
                  placeholder={t("login.password", "Password")}
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  data-testid="input-password"
                />
              </div>
              
              {err && <p className="text-red-500 text-sm">{err}</p>}
              
              <Button 
                className="w-full" 
                onClick={handlePasswordLogin} 
                disabled={loading}
                data-testid="button-signin"
              >
                {loading ? t("login.loading", "Loading...") : t("login.signin", "Sign In")}
              </Button>
            </TabsContent>
          </Tabs>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">
                  {t("login.orContinueWith", "Or continue with")}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <Button 
                variant="outline" 
                onClick={() => handleSocial("google")}
                data-testid="button-google"
              >
                {L.google}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleSocial("kakao")}
                data-testid="button-kakao"
              >
                {L.kakao}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleSocial("naver")}
                data-testid="button-naver"
              >
                {L.naver}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
