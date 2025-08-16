import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// 언어코드 정규화 + 적용
const norm = (raw?: string) => {
  const v = (raw || "").toLowerCase();
  if (v.startsWith("ko")) return "ko";
  if (v.startsWith("ja")) return "ja";
  if (v.startsWith("zh")) return "zh";
  if (v.startsWith("es")) return "es";
  if (v.startsWith("fr")) return "fr";
  if (v.startsWith("de")) return "de";
  if (v.startsWith("pt")) return "pt";
  if (v.startsWith("ru")) return "ru";
  if (v.startsWith("ar")) return "ar";
  if (v.startsWith("it")) return "it";
  if (v.startsWith("nl")) return "nl";
  return "en";
};

export default function LoginPage() {
  const { t, i18n } = useTranslation();

  const qs = new URLSearchParams(window.location.search);
  const initialTab = qs.get("tab") === "signin" ? "signin" : "signup";
  const [activeTab, setActiveTab] = useState<"signin" | "signup">(initialTab);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const lang = norm(qs.get("lang") || localStorage.getItem("lang") || navigator.language || "en");
    localStorage.setItem("lang", lang);
    i18n.changeLanguage(lang);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEmail = () => {/* TODO: submit */};
  const social = (p:"kakao"|"naver"|"google"|"apple"|"facebook") => { window.location.href = `/auth/${p}`; };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-blue-600">BitBack</h1>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="w-full bg-[#0f172a] text-slate-100 border border-slate-800 rounded-2xl shadow-xl">
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={(v)=>setActiveTab(v as any)} className="w-full">
                <div className="border-b border-slate-800">
                  <TabsList className="grid w-full grid-cols-2 bg-transparent h-auto">
                    <TabsTrigger value="signup" className="rounded-none py-4 text-base text-slate-300 data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-500">
                      {t('login.joinBitBack','BitBack에 가입하세요')}
                    </TabsTrigger>
                    <TabsTrigger value="signin" className="rounded-none py-4 text-base text-slate-300 data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-500">
                      {t('login.signIn','로그인')}
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Sign Up */}
                <TabsContent value="signup" className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-white">{t('login.headline','Shop smart, earn cash with BitBack')}</h2>
                    <p className="text-slate-300">{t('login.sub','Turn every purchase into real money you can spend or withdraw')}</p>
                  </div>

                  <Input
                    type="email"
                    placeholder={t('login.emailPlaceholder','이메일 주소를 입력하세요')}
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="h-12 bg-transparent text-slate-100 placeholder:text-slate-400 border border-slate-700 focus:border-blue-600 focus:ring-0"
                  />
                  <Button onClick={handleEmail} className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white">
                    {t('login.getStarted','시작하기')}
                  </Button>

                  <p className="text-xs text-slate-400 text-center leading-relaxed">
                    {t('login.termsAgreement','가입함으로써, 저는 BitBack의')}{' '}
                    <a href="/terms" className="text-blue-400 underline">{t('login.serviceTerms','서비스 약관')}</a>{' '}
                    {t('login.and','및')}{' '}
                    <a href="/privacy" className="text-blue-400 underline">{t('login.privacyPolicy','개인정보 보호정책')}</a>
                    {t('login.agree','에 동의합니다.')}
                  </p>

                  <div>
                    <div className="h-px bg-slate-800 my-5" />
                    <div className="flex items-center justify-between gap-4">
                      <button onClick={()=>social('kakao')} className="w-12 h-12 rounded-full bg-[#FEE500] text-[#191600] font-bold">K</button>
                      <button onClick={()=>social('naver')} className="w-12 h-12 rounded-full bg-[#03C75A] text-white font-bold">N</button>
                      <button onClick={()=>social('google')} className="w-12 h-12 rounded-full bg-white text-slate-700 font-semibold">G</button>
                      <button onClick={()=>social('apple')} className="w-12 h-12 rounded-full bg-black text-white font-semibold"></button>
                      <button onClick={()=>social('facebook')} className="w-12 h-12 rounded-full bg-[#1877F2] text-white font-semibold">f</button>
                    </div>
                  </div>
                </TabsContent>

                {/* Sign In */}
                <TabsContent value="signin" className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-white">{t('login.welcomeBack','환영합니다!')}</h2>
                    <p className="text-slate-300">{t('login.signInExisting','기존 계정에 로그인하세요')}</p>
                  </div>

                  <Input
                    type="email"
                    placeholder={t('login.emailPlaceholder','이메일 주소를 입력하세요')}
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="h-12 bg-transparent text-slate-100 placeholder:text-slate-400 border border-slate-700 focus:border-blue-600 focus:ring-0"
                  />
                  <Button onClick={handleEmail} className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white">
                    {t('login.sendSignInLink','로그인')}
                  </Button>

                  <div>
                    <div className="h-px bg-slate-800 my-5" />
                    <div className="flex items-center justify-between gap-4">
                      <button onClick={()=>social('kakao')} className="w-12 h-12 rounded-full bg-[#FEE500] text-[#191600] font-bold">K</button>
                      <button onClick={()=>social('naver')} className="w-12 h-12 rounded-full bg-[#03C75A] text-white font-bold">N</button>
                      <button onClick={()=>social('google')} className="w-12 h-12 rounded-full bg-white text-slate-700 font-semibold">G</button>
                      <button onClick={()=>social('apple')} className="w-12 h-12 rounded-full bg-black text-white font-semibold"></button>
                      <button onClick={()=>social('facebook')} className="w-12 h-12 rounded-full bg-[#1877F2] text-white font-semibold">f</button>
                    </div>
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
