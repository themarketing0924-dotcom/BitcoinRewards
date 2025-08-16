import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
// 1) 언어코드 정규화 함수 (en-US -> en, pt-BR -> pt 등)
const normalizeLang = (raw?: string) => {
  const s = (raw || "").toLowerCase();
  if (!s) return (localStorage.getItem("lang") || "en");
  if (s.startsWith("zh")) return "zh";
  if (s.startsWith("pt")) return "pt";
  if (s.startsWith("en")) return "en";
  if (s.startsWith("ko")) return "ko";
  if (s.startsWith("ja")) return "ja";
  if (s.startsWith("es")) return "es";
  if (s.startsWith("fr")) return "fr";
  if (s.startsWith("de")) return "de";
  if (s.startsWith("ru")) return "ru";
  if (s.startsWith("ar")) return "ar";
  if (s.startsWith("it")) return "it";
  if (s.startsWith("nl")) return "nl";
  return (localStorage.getItem("lang") || "en");
};

// 2) SNS 다국어 사전
const SNS_TEXT: Record<string, { kakao: string; naver: string; google: string; facebook: string }> = {
  en: { kakao: "Continue with Kakao", naver: "Continue with Naver", google: "Continue with Google", facebook: "Continue with Facebook" },
  ko: { kakao: "카카오로 시작하기", naver: "네이버로 시작하기", google: "Google로 시작하기", facebook: "Facebook으로 시작하기" },
  ja: { kakao: "Kakaoで始める", naver: "Naverで始める", google: "Googleで始める", facebook: "Facebookで始める" },
  zh: { kakao: "使用Kakao登录", naver: "使用Naver登录", google: "使用Google登录", facebook: "使用Facebook登录" },
  es: { kakao: "Continuar con Kakao", naver: "Continuar con Naver", google: "Continuar con Google", facebook: "Continuar con Facebook" },
  fr: { kakao: "Continuer avec Kakao", naver: "Continuer avec Naver", google: "Continuer avec Google", facebook: "Continuer avec Facebook" },
  de: { kakao: "Mit Kakao fortfahren", naver: "Mit Naver fortfahren", google: "Mit Google fortfahren", facebook: "Mit Facebook fortfahren" },
  pt: { kakao: "Continuar com Kakao", naver: "Continuar com Naver", google: "Continuar com Google", facebook: "Continuar com Facebook" },
  ru: { kakao: "Продолжить с Kakao", naver: "Продолжить с Naver", google: "Продолжить с Google", facebook: "Продолжить с Facebook" },
  ar: { kakao: "تابع باستخدام Kakao", naver: "تابع باستخدام Naver", google: "تابع باستخدام Google", facebook: "تابع باستخدام Facebook" },
  it: { kakao: "Continua con Kakao", naver: "Continua con Naver", google: "Continua con Google", facebook: "Continua con Facebook" },
  nl: { kakao: "Doorgaan met Kakao", naver: "Doorgaan met Naver", google: "Doorgaan met Google", facebook: "Doorgaan met Facebook" }
};
export default function LoginPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("signin");
  const [email, setEmail] = useState("");
  const [showEmailSent, setShowEmailSent] = useState(false);

  const handleSendSignInLink = () => {
    if (email.trim()) setShowEmailSent(true);
  };

  const handleReplitAuth = () => {
    window.location.href = "/api/login";
  };

  // ✅ 소셜 로그인 엔드포인트(원하시는 경로로 바꿔주세요)
  const handleSocial = (p: "kakao" | "naver" | "google") => {
    window.location.href = `/auth/${p}`;
  };

  // ✅ 배경은 화이트(심플)
  const bgClass = "min-h-screen bg-white";

  // ✅ 다크 카드 스타일(현재 쓰시던 톤 유지)
  const cardClass =
    "w-full bg-[#0f172a] text-slate-100 border border-slate-800 rounded-2xl shadow-xl";

  // 입력창(다크 카드에 어울리도록)
  const inputClass =
    "h-12 bg-transparent text-slate-100 placeholder:text-slate-400 border border-slate-700 focus:border-blue-600 focus:ring-0";

  // 액션 버튼(포인트 블루)
  const primaryBtnClass = "w-full h-12 bg-blue-600 hover:bg-blue-700 text-white";

  // 탭 활성 포커스(블루 언더라인)
  const tabsTriggerActive =
    "data-[state=active]:bg-transparent data-[state=active]:border-b-2 " +
    "data-[state=active]:border-blue-600 data-[state=active]:text-blue-500";

  if (showEmailSent) {
    return (
      <div className={`${bgClass} flex items-center justify-center p-4`}>
        <Card className={cardClass}>
          <CardContent className="p-8">
            <div className="text-center space-y-6 relative">
              <button
                onClick={() => setShowEmailSent(false)}
                className="absolute top-2 left-2 p-2 text-slate-400 hover:text-slate-200"
                aria-label={t("login.back", "뒤로")}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="flex justify-center">
                <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center">
                  <div className="relative">
                    <Mail className="h-8 w-8 text-blue-400" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-white">
                  {t("login.checkEmailTitle", "로그인하려면 이메일을 확인하세요")}
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  <span className="font-medium text-white">{email}</span>
                  {t(
                    "login.checkEmailDesc",
                    "으로 보낸 이메일의 링크를 클릭해 로그인하세요. 이메일을 받지 못한 경우 스팸 폴더를 확인해 보세요."
                  )}
                </p>
              </div>

              <Button variant="secondary" className="w-full" onClick={() => setShowEmailSent(false)}>
                {t("login.resendEmail", "이메일 재전송")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ✅ 소셜 버튼(브랜드 컬러 적용)
  const SocialButtons = () => (
    <div className="space-y-3">
      <button
        onClick={() => handleSocial("kakao")}
        className="w-full h-12 rounded-xl bg-[#FEE500] text-[#191600] font-bold"
      >
        카카오로 시작하기
      </button>
      <button
        onClick={() => handleSocial("naver")}
        className="w-full h-12 rounded-xl bg-[#03C75A] text-white font-bold"
      >
        네이버로 시작하기
      </button>
      <button
        onClick={() => handleSocial("google")}
        className="w-full h-12 rounded-xl bg-white text-slate-700 font-semibold border border-slate-300"
      >
        <span className="inline-flex items-center gap-2">
          {/* 심플 구글 G 아이콘 */}
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.6 32.9 29.3 36 24 36a12 12 0 1 1 0-24 11.9 11.9 0 0 1 8.5 3.5l5.7-5.7C34.5 6 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8A12 12 0 0 1 24 12a11.9 11.9 0 0 1 8.5 3.5l5.7-5.7C34.5 6 29.5 4 24 4 16 4 9.2 8.3 6.3 14.7z"/>
            <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.2A12 12 0 0 1 12.9 28l-6.4 5C9.2 39.7 16 44 24 44z"/>
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3C34.6 32.9 30.3 36 24 36v8c8 0 15-5.4 17.6-13.1.4-1.1.6-2.3.6-3.4 0-1.2-.1-2.3-.4-3.5z"/>
          </svg>
          Google로 시작하기
        </span>
      </button>
    </div>
  );

  return (
    <div className={bgClass}>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* ✅ 상단 로고: 카드 포인트 블루 컬러로 */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-blue-600">BitBack</h1>
          </div>

          {/* ✅ 메인 로그인/가입 카드(다크톤 유지) */}
          <Card className={cardClass}>
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                {/* 탭 헤더 */}
                <div className="border-b border-slate-800">
                  <TabsList className="grid w-full grid-cols-2 bg-transparent h-auto">
                    <TabsTrigger
                      value="signin"
                      className={`rounded-none py-4 text-base font-medium text-slate-300 ${tabsTriggerActive}`}
                    >
                      {t("login.signIn", "로그인")}
                    </TabsTrigger>
                    <TabsTrigger
                      value="signup"
                      className={`rounded-none py-4 text-base font-medium text-slate-300 ${tabsTriggerActive}`}
                    >
                      {t("login.joinBitBack", "BitBack에 가입하세요")}
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* 로그인 */}
                <TabsContent value="signin" className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-white">
                      {t("login.welcomeBack", "환영합니다!")}
                    </h2>
                    <p className="text-slate-300">{t("login.signInExisting", "기존 계정에 로그인하세요")}</p>
                  </div>

                  <div className="space-y-4">
                    <Input
                      type="email"
                      placeholder={t("login.emailPlaceholder", "이메일 주소를 입력하세요")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />

                    <Button onClick={handleSendSignInLink} className={primaryBtnClass}>
                      {t("login.sendSignInLink", "로그인 링크 보내기")}
                    </Button>

                    <Button variant="link" className="w-full text-blue-500" onClick={handleReplitAuth}>
                      {t("login.signInWithPassword", "비밀번호로 로그인")}
                    </Button>
                  </div>

                  {/* ✅ 소셜 로그인(로그인 탭에도 노출) */}
                  <div className="mt-2">
                    <div className="h-px bg-slate-800 my-5" />
                    <SocialButtons />
                  </div>
                </TabsContent>

                {/* 가입 */}
                <TabsContent value="signup" className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-xl font-bold text-white">
                      {t("login.joinBitBackTitle", "BitBack에 가입하여 수익을 올리세요")}
                    </h2>
                    <p className="text-slate-300">
                      {t("login.joinBitBackSubtitle", "BitBack을 만나면, 매일의 소비가 자산이 됩니다.")}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Input
                      type="email"
                      placeholder={t("login.emailPlaceholder", "이메일 주소를 입력하세요")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />

                    <Button onClick={handleSendSignInLink} className={primaryBtnClass}>
                      {t("login.getStarted", "계속하다")}
                    </Button>

                    <div className="text-xs text-slate-400 text-center leading-relaxed">
                      {t("login.termsAgreement", "가입함으로써, 저는 BitBack의")}{" "}
                      <a href="/terms" className="text-blue-400 underline">
                        {t("login.serviceTerms", "서비스 약관")}
                      </a>{" "}
                      {t("login.and", "및")}{" "}
                      <a href="/privacy" className="text-blue-400 underline">
                        {t("login.privacyPolicy", "개인정보 처리방침")}
                      </a>{" "}
                      {t("login.agree", "에 동의합니다.")}
                    </div>
                  </div>

                  {/* ✅ 소셜 간편가입(가입 탭 하단) */}
                  <div>
                    <div className="h-px bg-slate-800 my-5" />
                    <SocialButtons />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
