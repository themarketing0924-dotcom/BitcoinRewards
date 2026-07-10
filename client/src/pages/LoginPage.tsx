import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { X, Globe } from "lucide-react";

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
  const [currentLang, setCurrentLang] = useState("ko");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [showEmailSignup, setShowEmailSignup] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPassword2, setSignupPassword2] = useState("");

  useEffect(() => {
    const lang = norm(qs.get("lang") || localStorage.getItem("lang") || navigator.language || "ko");
    localStorage.setItem("lang", lang);
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Language-specific branding and content
  const getBrandingContent = () => {
    switch (currentLang) {
      case "ko":
        return {
          brand: "BitBack",
          title: "BitBack과 함께",
          subtitle: "스마트한 쇼핑, 실제 캐시백 리워드",
          emailPlaceholder: "이메일을 입력해 주세요.",
          passwordPlaceholder: "비밀번호를 입력해 주세요.",
          loginButton: "로그인",
          rememberMe: "로그인 유지",
          forgotPassword: "아이디/비밀번호 찾기",
          snsLogin: "SNS 간편 로그인",
          notMember: "아직 BitBack 회원이 아니신가요?",
          signUp: "회원가입",
          alreadyMember: "이미 BitBack 회원이신가요?",
          signIn: "로그인",
          kakaoStart: "카카오로 시작하기",
          naverStart: "네이버로 시작하기",
          emailStart: "이메일로 시작하기"
        };
      case "ja":
        return {
          brand: "BitBack",
          title: "BitBackと一緒に",
          subtitle: "スマートショッピング、リアルキャッシュバック",
          emailPlaceholder: "メールアドレスを入力してください",
          passwordPlaceholder: "パスワードを入力してください",
          loginButton: "ログイン",
          rememberMe: "ログイン状態を保持",
          forgotPassword: "ID・パスワードを忘れた方",
          snsLogin: "SNS簡単ログイン",
          notMember: "まだBitBackメンバーではありませんか？",
          signUp: "会員登録",
          alreadyMember: "すでにBitBackメンバーですか？",
          signIn: "ログイン",
          kakaoStart: "Kakaoで始める",
          naverStart: "Naverで始める",
          emailStart: "メールで始める"
        };
      case "zh":
        return {
          brand: "BitBack",
          title: "与BitBack一起",
          subtitle: "智能购物，真实现金返还",
          emailPlaceholder: "请输入邮箱",
          passwordPlaceholder: "请输入密码",
          loginButton: "登录",
          rememberMe: "保持登录",
          forgotPassword: "忘记账号/密码",
          snsLogin: "SNS快捷登录",
          notMember: "还不是BitBack会员？",
          signUp: "注册",
          alreadyMember: "已经是BitBack会员？",
          signIn: "登录",
          kakaoStart: "用Kakao开始",
          naverStart: "用Naver开始",
          emailStart: "用邮箱开始"
        };
      case "es":
        return {
          brand: "BitBack",
          title: "Junto con BitBack",
          subtitle: "Compras inteligentes, recompensas reales",
          emailPlaceholder: "Ingresa tu email",
          passwordPlaceholder: "Ingresa tu contraseña",
          loginButton: "Iniciar sesión",
          rememberMe: "Mantener sesión",
          forgotPassword: "¿Olvidaste tu ID/contraseña?",
          snsLogin: "Inicio rápido con redes sociales",
          notMember: "¿Aún no eres miembro de BitBack?",
          signUp: "Registrarse",
          alreadyMember: "¿Ya eres miembro de BitBack?",
          signIn: "Iniciar sesión",
          kakaoStart: "Comenzar con Kakao",
          naverStart: "Comenzar con Naver",
          emailStart: "Comenzar con email"
        };
      case "fr":
        return {
          brand: "BitBack",
          title: "Avec BitBack",
          subtitle: "Shopping intelligent, vraies récompenses",
          emailPlaceholder: "Entrez votre email",
          passwordPlaceholder: "Entrez votre mot de passe",
          loginButton: "Se connecter",
          rememberMe: "Rester connecté",
          forgotPassword: "ID/mot de passe oublié?",
          snsLogin: "Connexion rapide SNS",
          notMember: "Pas encore membre BitBack?",
          signUp: "S'inscrire",
          alreadyMember: "Déjà membre BitBack?",
          signIn: "Se connecter",
          kakaoStart: "Commencer avec Kakao",
          naverStart: "Commencer avec Naver",
          emailStart: "Commencer avec email"
        };
      case "de":
        return {
          brand: "BitBack",
          title: "Mit BitBack",
          subtitle: "Smart einkaufen, echte Belohnungen",
          emailPlaceholder: "E-Mail eingeben",
          passwordPlaceholder: "Passwort eingeben",
          loginButton: "Anmelden",
          rememberMe: "Angemeldet bleiben",
          forgotPassword: "ID/Passwort vergessen?",
          snsLogin: "SNS Schnell-Anmeldung",
          notMember: "Noch kein BitBack Mitglied?",
          signUp: "Registrieren",
          alreadyMember: "Bereits BitBack Mitglied?",
          signIn: "Anmelden",
          kakaoStart: "Mit Kakao starten",
          naverStart: "Mit Naver starten",
          emailStart: "Mit E-Mail starten"
        };
      case "pt":
        return {
          brand: "BitBack",
          title: "Com BitBack",
          subtitle: "Compras inteligentes, recompensas reais",
          emailPlaceholder: "Digite seu email",
          passwordPlaceholder: "Digite sua senha",
          loginButton: "Entrar",
          rememberMe: "Manter conectado",
          forgotPassword: "Esqueceu ID/senha?",
          snsLogin: "Login rápido com redes sociais",
          notMember: "Ainda não é membro BitBack?",
          signUp: "Cadastrar",
          alreadyMember: "Já é membro BitBack?",
          signIn: "Entrar",
          kakaoStart: "Começar com Kakao",
          naverStart: "Começar com Naver",
          emailStart: "Começar com email"
        };
      case "ru":
        return {
          brand: "BitBack",
          title: "С BitBack",
          subtitle: "Умные покупки, реальные награды",
          emailPlaceholder: "Введите email",
          passwordPlaceholder: "Введите пароль",
          loginButton: "Войти",
          rememberMe: "Запомнить меня",
          forgotPassword: "Забыли ID/пароль?",
          snsLogin: "Быстрый вход через соцсети",
          notMember: "Еще не участник BitBack?",
          signUp: "Регистрация",
          alreadyMember: "Уже участник BitBack?",
          signIn: "Войти",
          kakaoStart: "Начать с Kakao",
          naverStart: "Начать с Naver",
          emailStart: "Начать с email"
        };
      case "ar":
        return {
          brand: "BitBack",
          title: "مع BitBack",
          subtitle: "تسوق ذكي، مكافآت حقيقية",
          emailPlaceholder: "أدخل البريد الإلكتروني",
          passwordPlaceholder: "أدخل كلمة المرور",
          loginButton: "تسجيل الدخول",
          rememberMe: "تذكرني",
          forgotPassword: "نسيت المعرف/كلمة المرور؟",
          snsLogin: "تسجيل دخول سريع عبر الشبكات الاجتماعية",
          notMember: "لست عضواً في BitBack بعد؟",
          signUp: "التسجيل",
          alreadyMember: "عضو في BitBack بالفعل؟",
          signIn: "تسجيل الدخول",
          kakaoStart: "ابدأ مع Kakao",
          naverStart: "ابدأ مع Naver",
          emailStart: "ابدأ مع البريد الإلكتروني"
        };
      case "it":
        return {
          brand: "BitBack",
          title: "Con BitBack",
          subtitle: "Shopping intelligente, premi reali",
          emailPlaceholder: "Inserisci email",
          passwordPlaceholder: "Inserisci password",
          loginButton: "Accedi",
          rememberMe: "Rimani connesso",
          forgotPassword: "Dimenticato ID/password?",
          snsLogin: "Accesso rapido social",
          notMember: "Non sei ancora membro BitBack?",
          signUp: "Registrati",
          alreadyMember: "Già membro BitBack?",
          signIn: "Accedi",
          kakaoStart: "Inizia con Kakao",
          naverStart: "Inizia con Naver",
          emailStart: "Inizia con email"
        };
      case "nl":
        return {
          brand: "BitBack",
          title: "Met BitBack",
          subtitle: "Slim winkelen, echte beloningen",
          emailPlaceholder: "Voer email in",
          passwordPlaceholder: "Voer wachtwoord in",
          loginButton: "Inloggen",
          rememberMe: "Ingelogd blijven",
          forgotPassword: "ID/wachtwoord vergeten?",
          snsLogin: "Snelle sociale login",
          notMember: "Nog geen BitBack lid?",
          signUp: "Registreren",
          alreadyMember: "Al BitBack lid?",
          signIn: "Inloggen",
          kakaoStart: "Begin met Kakao",
          naverStart: "Begin met Naver",
          emailStart: "Begin met email"
        };
      default: // English
        return {
          brand: "BitBack",
          title: "Together with BitBack",
          subtitle: "Smart shopping, real cash rewards",
          emailPlaceholder: "Enter your email",
          passwordPlaceholder: "Enter your password",
          loginButton: "Sign In",
          rememberMe: "Keep me signed in",
          forgotPassword: "Forgot ID/Password?",
          snsLogin: "SNS Quick Login",
          notMember: "Not a BitBack member yet?",
          signUp: "Sign Up",
          alreadyMember: "Already a BitBack member?",
          signIn: "Sign In",
          kakaoStart: "Start with Kakao",
          naverStart: "Start with Naver",
          emailStart: "Start with Email"
        };
    }
  };

  const content = getBrandingContent();

  const handleLogin = async () => {
    setAuthError("");
    if (!email.trim() || !password) {
      setAuthError(currentLang === "ko" ? "이메일과 비밀번호를 입력해주세요." : "Please enter your email and password.");
      return;
    }
    setAuthLoading(true);
    try {
      const response = await fetch('/api/login-local', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        window.location.href = data.redirectTo || '/dashboard';
      } else {
        setAuthError(data.message || (currentLang === "ko" ? "로그인에 실패했습니다." : "Login failed."));
      }
    } catch (error) {
      setAuthError(currentLang === "ko" ? "로그인 중 오류가 발생했습니다." : "An error occurred while logging in.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailSignup = async () => {
    setAuthError("");
    if (!signupName.trim()) {
      setAuthError(currentLang === "ko" ? "이름을 입력하세요." : "Please enter your name.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(signupEmail)) {
      setAuthError(currentLang === "ko" ? "올바른 이메일 형식이 아닙니다." : "Invalid email format.");
      return;
    }
    if (signupPassword.length < 8) {
      setAuthError(currentLang === "ko" ? "비밀번호는 8자 이상이어야 합니다." : "Password must be at least 8 characters.");
      return;
    }
    if (signupPassword !== signupPassword2) {
      setAuthError(currentLang === "ko" ? "비밀번호가 일치하지 않습니다." : "Passwords do not match.");
      return;
    }

    setAuthLoading(true);
    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: signupName.trim(), email: signupEmail.trim(), password: signupPassword }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        window.location.href = data.redirectTo || '/dashboard';
      } else {
        setAuthError(data.message || (currentLang === "ko" ? "회원가입에 실패했습니다." : "Signup failed."));
      }
    } catch (error) {
      setAuthError(currentLang === "ko" ? "회원가입 중 오류가 발생했습니다." : "An error occurred during signup.");
    } finally {
      setAuthLoading(false);
    }
  };
  
  const social = (p:"kakao"|"naver"|"google"|"apple"|"facebook") => { 
    // For now, all social logins redirect to Replit Auth
    // TODO: Implement actual social auth providers
    window.location.href = '/api/login';
  };

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' }
  ];

  const changeLanguage = (langCode: string) => {
    localStorage.setItem("lang", langCode);
    i18n.changeLanguage(langCode);
    setCurrentLang(langCode);
    // Update URL without refresh
    const url = new URL(window.location.href);
    url.searchParams.set('lang', langCode);
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4" dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-md">
        <Card className="w-full bg-card border border-border rounded-2xl shadow-lg relative">
          <CardContent className="p-0">
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              {/* Language Selector */}
              <div className="relative group">
                <button className="flex items-center gap-1 p-2 rounded-md hover:bg-secondary transition-colors" data-testid="language-selector">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{languages.find(l => l.code === currentLang)?.flag}</span>
                </button>
                <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20">
                  <div className="py-1 max-h-60 overflow-y-auto">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full px-3 py-2 text-left hover:bg-secondary flex items-center gap-2 text-sm ${
                          currentLang === lang.code ? 'bg-secondary text-foreground' : 'text-muted-foreground'
                        }`}
                        data-testid={`lang-${lang.code}`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <X className="w-6 h-6 text-muted-foreground cursor-pointer hover:text-foreground" data-testid="button-close" />
            </div>

            <Tabs value={activeTab} onValueChange={(v)=>setActiveTab(v as any)} className="w-full">
              <TabsContent value="signin" className="p-8 space-y-6">
                <div className="text-center pt-4">
                  <h2 className="text-3xl font-bold text-foreground">{content.brand}</h2>
                </div>

                {authError && activeTab === 'signin' && (
                  <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm text-center" data-testid="text-auth-error">
                    {authError}
                  </div>
                )}

                <div className="space-y-4">
                  <Input
                    type="email"
                    placeholder={content.emailPlaceholder}
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="h-12 bg-background text-foreground placeholder:text-muted-foreground border-input focus:border-ring focus:ring-0 rounded-md"
                    data-testid="input-email"
                  />
                  <Input
                    type="password"
                    placeholder={content.passwordPlaceholder}
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className="h-12 bg-background text-foreground placeholder:text-muted-foreground border-input focus:border-ring focus:ring-0 rounded-md"
                    data-testid="input-password"
                  />
                </div>

                <Button onClick={handleLogin} disabled={authLoading} className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-md" data-testid="button-login">
                  {authLoading ? '...' : content.loginButton}
                </Button>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="remember" 
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                      data-testid="checkbox-remember"
                    />
                    <label htmlFor="remember" className="text-muted-foreground cursor-pointer">{content.rememberMe}</label>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground" data-testid="link-forgot-password">
                    {content.forgotPassword}
                  </button>
                </div>

                <div>
                  <p className="text-center text-muted-foreground text-sm mb-4">{content.snsLogin}</p>
                  <div className="flex items-center justify-center gap-4">
                    <button onClick={()=>social('kakao')} className="w-12 h-12 rounded-full bg-[#FEE500] flex items-center justify-center text-black font-bold hover:bg-[#F5D800] transition-colors" data-testid="social-kakao">
                      💬
                    </button>
                    <button onClick={()=>social('naver')} className="w-12 h-12 rounded-full bg-[#03C75A] flex items-center justify-center text-white font-bold hover:bg-[#02B74C] transition-colors" data-testid="social-naver">
                      N
                    </button>
                    <button onClick={()=>social('google')} className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-foreground font-semibold hover:bg-secondary transition-colors" data-testid="social-google">
                      G
                    </button>
                    <button onClick={()=>social('apple')} className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-colors" data-testid="social-apple">
                      🍎
                    </button>
                    <button onClick={()=>social('facebook')} className="w-12 h-12 rounded-full bg-[#1877F2] flex items-center justify-center text-white font-semibold hover:bg-[#166FE5] transition-colors" data-testid="social-facebook">
                      f
                    </button>
                  </div>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  {content.notMember} <button onClick={() => setActiveTab('signup')} className="text-primary hover:text-primary/80 font-medium" data-testid="link-signup">{content.signUp}</button>
                </div>
              </TabsContent>

              <TabsContent value="signup" className="p-8 space-y-6">
                <div className="text-center space-y-4 pt-4">
                  <h2 className="text-3xl font-bold text-foreground">{content.title}</h2>
                  <p className="text-lg text-muted-foreground font-medium">{content.subtitle}</p>
                </div>

                {authError && activeTab === 'signup' && (
                  <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm text-center" data-testid="text-signup-error">
                    {authError}
                  </div>
                )}

                {!showEmailSignup ? (
                  <>
                    <div className="space-y-4">
                      <Button 
                        onClick={()=>social('kakao')} 
                        className="w-full h-12 bg-[#FEE500] hover:bg-[#F5D800] text-black font-semibold flex items-center justify-center gap-2 rounded-md transition-colors"
                        data-testid="social-kakao-signup"
                      >
                        <span className="text-lg">💬</span>
                        {content.kakaoStart}
                      </Button>

                      <Button 
                        onClick={()=>social('naver')} 
                        className="w-full h-12 bg-[#03C75A] hover:bg-[#02B74C] text-white font-semibold flex items-center justify-center gap-2 rounded-md transition-colors"
                        data-testid="social-naver-signup"
                      >
                        <span className="font-bold">N</span>
                        {content.naverStart}
                      </Button>

                      <Button 
                        onClick={() => { setAuthError(""); setShowEmailSignup(true); }} 
                        className="w-full h-12 bg-background hover:bg-secondary text-foreground font-medium border border-border rounded-md transition-colors"
                        data-testid="email-signup"
                      >
                        {content.emailStart}
                      </Button>
                    </div>

                    <div className="flex items-center justify-center gap-4 pt-2">
                      <button onClick={()=>social('google')} className="w-12 h-12 rounded-full bg-secondary hover:bg-secondary/80 flex items-center justify-center border border-border transition-colors" data-testid="social-google-signup">
                        <span className="text-foreground font-semibold">G</span>
                      </button>
                      <button onClick={()=>social('apple')} className="w-12 h-12 rounded-full bg-black hover:bg-gray-800 flex items-center justify-center transition-colors" data-testid="social-apple-signup">
                        <span className="text-white">🍎</span>
                      </button>
                      <button onClick={()=>social('facebook')} className="w-12 h-12 rounded-full bg-[#1877F2] hover:bg-[#166FE5] flex items-center justify-center transition-colors" data-testid="social-facebook-signup">
                        <span className="text-white font-semibold">f</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <Input
                      type="text"
                      placeholder={currentLang === "ko" ? "이름" : "Full name"}
                      value={signupName}
                      onChange={(e)=>setSignupName(e.target.value)}
                      className="h-12 bg-background text-foreground placeholder:text-muted-foreground border-input focus:border-ring focus:ring-0 rounded-md"
                      data-testid="input-signup-name"
                    />
                    <Input
                      type="email"
                      placeholder={content.emailPlaceholder}
                      value={signupEmail}
                      onChange={(e)=>setSignupEmail(e.target.value)}
                      className="h-12 bg-background text-foreground placeholder:text-muted-foreground border-input focus:border-ring focus:ring-0 rounded-md"
                      data-testid="input-signup-email"
                    />
                    <Input
                      type="password"
                      placeholder={content.passwordPlaceholder}
                      value={signupPassword}
                      onChange={(e)=>setSignupPassword(e.target.value)}
                      className="h-12 bg-background text-foreground placeholder:text-muted-foreground border-input focus:border-ring focus:ring-0 rounded-md"
                      data-testid="input-signup-password"
                    />
                    <Input
                      type="password"
                      placeholder={currentLang === "ko" ? "비밀번호 확인" : "Confirm password"}
                      value={signupPassword2}
                      onChange={(e)=>setSignupPassword2(e.target.value)}
                      className="h-12 bg-background text-foreground placeholder:text-muted-foreground border-input focus:border-ring focus:ring-0 rounded-md"
                      data-testid="input-signup-password2"
                    />
                    <Button onClick={handleEmailSignup} disabled={authLoading} className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-md" data-testid="button-submit-signup">
                      {authLoading ? '...' : content.signUp}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => { setAuthError(""); setShowEmailSignup(false); }}
                      className="w-full h-10 text-muted-foreground"
                      data-testid="button-back-signup"
                    >
                      {currentLang === "ko" ? "뒤로" : "Back"}
                    </Button>
                  </div>
                )}

                <div className="text-center text-sm text-muted-foreground pt-4">
                  {content.alreadyMember} <button onClick={() => setActiveTab('signin')} className="text-primary hover:text-primary/80 font-medium" data-testid="link-signin">{content.signIn}</button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}