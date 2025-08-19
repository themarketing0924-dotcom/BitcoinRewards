import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";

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
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const lang = norm(qs.get("lang") || localStorage.getItem("lang") || navigator.language || "en");
    localStorage.setItem("lang", lang);
    i18n.changeLanguage(lang);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = () => {/* TODO: submit login */};
  const handleSignUp = () => {/* TODO: submit signup */};
  const social = (p:"kakao"|"naver"|"google"|"apple"|"facebook") => { window.location.href = `/auth/${p}`; };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="w-full bg-white border border-gray-200 rounded-2xl shadow-lg relative">
          <CardContent className="p-0">
            <div className="absolute top-4 right-4 z-10">
              <X className="w-6 h-6 text-gray-400 cursor-pointer hover:text-gray-600" data-testid="button-close" />
            </div>

            <Tabs value={activeTab} onValueChange={(v)=>setActiveTab(v as any)} className="w-full">
              <TabsContent value="signin" className="p-8 space-y-6">
                <div className="text-center pt-4">
                  <h2 className="text-3xl font-bold text-black">kmong</h2>
                </div>

                <div className="space-y-4">
                  <Input
                    type="email"
                    placeholder="이메일을 입력해 주세요."
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="h-12 bg-white text-black placeholder:text-gray-400 border border-gray-300 focus:border-gray-500 focus:ring-0 rounded-md"
                    data-testid="input-email"
                  />
                  <Input
                    type="password"
                    placeholder="비밀번호를 입력해 주세요."
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className="h-12 bg-white text-black placeholder:text-gray-400 border border-gray-300 focus:border-gray-500 focus:ring-0 rounded-md"
                    data-testid="input-password"
                  />
                </div>

                <Button onClick={handleLogin} className="w-full h-12 bg-[#FEE500] hover:bg-[#F5D800] text-black font-semibold rounded-md" data-testid="button-login">
                  로그인
                </Button>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="remember" 
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                      data-testid="checkbox-remember"
                    />
                    <label htmlFor="remember" className="text-gray-600 cursor-pointer">로그인 유지</label>
                  </div>
                  <button className="text-gray-600 hover:text-gray-800" data-testid="link-forgot-password">
                    아이디/비밀번호 찾기
                  </button>
                </div>

                <div>
                  <p className="text-center text-gray-500 text-sm mb-4">SNS 간편 로그인</p>
                  <div className="flex items-center justify-center gap-4">
                    <button onClick={()=>social('kakao')} className="w-12 h-12 rounded-full bg-[#FEE500] flex items-center justify-center text-black font-bold" data-testid="social-kakao">
                      💬
                    </button>
                    <button onClick={()=>social('naver')} className="w-12 h-12 rounded-full bg-[#03C75A] flex items-center justify-center text-white font-bold" data-testid="social-naver">
                      N
                    </button>
                    <button onClick={()=>social('google')} className="w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-600 font-semibold" data-testid="social-google">
                      G
                    </button>
                    <button onClick={()=>social('apple')} className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white" data-testid="social-apple">
                      🍎
                    </button>
                    <button onClick={()=>social('facebook')} className="w-12 h-12 rounded-full bg-[#1877F2] flex items-center justify-center text-white font-semibold" data-testid="social-facebook">
                      f
                    </button>
                  </div>
                </div>

                <div className="text-center text-sm text-gray-600">
                  아직 크몽 회원이 아니신가요? <button onClick={() => setActiveTab('signup')} className="text-blue-600 hover:text-blue-800 font-medium" data-testid="link-signup">회원가입</button>
                </div>
              </TabsContent>

              <TabsContent value="signup" className="p-8 space-y-6">
                <div className="text-center space-y-4 pt-4">
                  <h2 className="text-3xl font-bold text-black">크몽과 함께</h2>
                  <p className="text-lg text-gray-700 font-medium">비즈니스 성공을 시작해보세요!</p>
                </div>

                <div className="space-y-4">
                  <Button 
                    onClick={()=>social('kakao')} 
                    className="w-full h-12 bg-[#FEE500] hover:bg-[#F5D800] text-black font-semibold flex items-center justify-center gap-2 rounded-md"
                    data-testid="social-kakao-signup"
                  >
                    <span className="text-lg">💬</span>
                    카카오로 시작하기
                  </Button>

                  <Button 
                    onClick={()=>social('naver')} 
                    className="w-full h-12 bg-[#03C75A] hover:bg-[#02B74C] text-white font-semibold flex items-center justify-center gap-2 rounded-md"
                    data-testid="social-naver-signup"
                  >
                    <span className="font-bold">N</span>
                    네이버로 시작하기
                  </Button>

                  <Button 
                    onClick={() => setActiveTab('signin')} 
                    className="w-full h-12 bg-white hover:bg-gray-50 text-black font-medium border border-gray-300 rounded-md"
                    data-testid="email-signup"
                  >
                    이메일로 시작하기
                  </Button>
                </div>

                <div className="flex items-center justify-center gap-4 pt-2">
                  <button onClick={()=>social('google')} className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center border border-gray-300" data-testid="social-google-signup">
                    <span className="text-gray-600 font-semibold">G</span>
                  </button>
                  <button onClick={()=>social('apple')} className="w-12 h-12 rounded-full bg-black hover:bg-gray-800 flex items-center justify-center" data-testid="social-apple-signup">
                    <span className="text-white">🍎</span>
                  </button>
                  <button onClick={()=>social('facebook')} className="w-12 h-12 rounded-full bg-[#1877F2] hover:bg-[#166FE5] flex items-center justify-center" data-testid="social-facebook-signup">
                    <span className="text-white font-semibold">f</span>
                  </button>
                </div>

                <div className="text-center text-sm text-gray-600 pt-4">
                  이미 크몽 회원이신가요? <button onClick={() => setActiveTab('signin')} className="text-blue-600 hover:text-blue-800 font-medium" data-testid="link-signin">로그인</button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}