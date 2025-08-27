// client/src/pages/SignupUnified.tsx
import { useEffect, useMemo, useState } from "react";
import i18n from "i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// LoginPage.tsx 맨 위 import 밑에 붙여넣기
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// 🌍 SNS 다국어 사전 추가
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

/* -----------------------------
   설정
----------------------------- */
type Lang = "ko"|"en"|"ja"|"zh"|"es"|"fr"|"de"|"pt"|"ru"|"ar"|"it"|"nl";
type Provider = "kakao"|"naver"|"google"|"facebook";
const RTL: Partial<Record<Lang, boolean>> = { ar: true };

const getLangFromURL = (): Lang => {
  const q = new URLSearchParams(window.location.search);
  const v = (q.get("lang") || localStorage.getItem("lang") || navigator.language.split("-")[0] || "en") as Lang;
  return (["ko","en","ja","zh","es","fr","de","pt","ru","ar","it","nl"] as Lang[]).includes(v) ? v : "en";
};
const applyLang = (lang: Lang) => {
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL[lang] ? "rtl" : "ltr";
  localStorage.setItem("lang", lang);
  if (i18n?.language && i18n.language !== lang) i18n.changeLanguage(lang);
};

const emailOk = (v:string)=> /\S+@\S+\.\S+/.test(v);
const pwOk = (v:string)=> /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()\-_=+[\]{};:'",.<>/?`~]{8,}$/.test(v);

/* -----------------------------
   텍스트 (간단 내장 사전)
----------------------------- */
const T = (lang:Lang) => {
  const ko = {
    title:"회원 가입",
    subtitle:"3초 만에 시작하세요. 전화번호 없이 간편 가입!",
    name:"이름", email:"이메일", password:"비밀번호", password2:"비밀번호 확인",
    required:"(필수)", optional:"(선택)",
    tos:"서비스 약관", privacy:"개인정보 처리방침",
    agreeTos:"서비스 약관에 동의합니다.",
    agreePrivacy:"개인정보 처리방침에 동의합니다.",
    agreeAge:"(필수) 만 14세 이상입니다.",
    agreeMarketing:"(선택) 마케팅 정보 수신 동의",
    signup:"회원 가입", or:"또는",
    startKakao:"카카오로 시작하기", startNaver:"네이버로 시작하기",
    startGoogle:"Google로 시작하기", startFacebook:"Facebook으로 시작하기",
    haveAccount:"이미 계정이 있으신가요?", login:"로그인",
    errName:"이름을 입력하세요.", errEmail:"올바른 이메일 형식이 아닙니다.",
    errPw:"비밀번호는 8자 이상, 영문/숫자를 포함해야 합니다.",
    errPw2:"비밀번호가 일치하지 않습니다.", errTerms:"약관 및 개인정보 동의가 필요합니다."
  };
  const en = {
    title:"Create your account",
    subtitle:"Start in 3 seconds. No phone number required.",
    name:"Full name", email:"Email", password:"Password", password2:"Confirm password",
    required:"(required)", optional:"(optional)",
    tos:"Terms of Service", privacy:"Privacy Policy",
    agreeTos:"I agree to the Terms of Service.",
    agreePrivacy:"I agree to the Privacy Policy.",
    agreeAge:"I confirm I am 14+ years old.",
    agreeMarketing:"(optional) I agree to receive marketing messages.",
    signup:"Sign up", or:"or",
    startKakao:"Continue with Kakao", startNaver:"Continue with Naver",
    startGoogle:"Continue with Google", startFacebook:"Continue with Facebook",
    haveAccount:"Already have an account?", login:"Log in",
    errName:"Please enter your name.", errEmail:"Invalid email format.",
    errPw:"Password must be at least 8 characters with letters and numbers.",
    errPw2:"Passwords do not match.", errTerms:"You must accept the terms and privacy policy."
  };
  const dict:Record<Lang, any> = { en, ko, ja:en, zh:en, es:en, fr:en, de:en, pt:en, ru:en, ar:en, it:en, nl:en };
  return dict[lang] || en;
};

/* -----------------------------
   메인 컴포넌트
----------------------------- */
export default function SignupUnified(){
  const [lang, setLang] = useState<Lang>("en");
  const [loading, setLoading] = useState(false);
  const tr = useMemo(()=>T(lang),[lang]);

  useEffect(()=>{
    const cur = getLangFromURL();
    setLang(cur);
    applyLang(cur);
  },[]);

  // 폼 상태 (전화번호 제거)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [agreeT, setAgreeT] = useState(false);
  const [agreeP, setAgreeP] = useState(false);
  const [agreeAge, setAgreeAge] = useState(false); // KR만 필수 처리
  const [agreeM, setAgreeM] = useState(false);
  const [err, setErr] = useState("");

  const submit = async ()=>{
    setErr("");
    if(!name.trim()) return setErr(tr.errName);
    if(!emailOk(email)) return setErr(tr.errEmail);
    if(!pwOk(pw)) return setErr(tr.errPw);
    if(pw!==pw2) return setErr(tr.errPw2);
    const needAge = (lang==="ko");
    if(!(agreeT && agreeP && (!needAge || agreeAge))) return setErr(tr.errTerms);

    setLoading(true);
    const res = await fetch("/api/signup", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        password: pw,
        lang,
        agree: { terms: agreeT, privacy: agreeP, age14: needAge ? agreeAge : true, marketing: agreeM }
      })
    });
    setLoading(false);
    if(!res.ok){
      const msg = await res.text();
      return setErr(msg || "Signup failed");
    }
    window.location.href = `/welcome?lang=${lang}`;
  };

  const social = (p:Provider)=>{ window.location.href = `/auth/${p}?lang=${lang}`; };

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      {/* 상단 바: 로고 & 언어 스위치 */}
      <div className="container mx-auto px-4 pt-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">BitBack</h1>
        <LangSwitcher value={lang} onChange={(l)=>{ setLang(l); applyLang(l); }} />
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">{tr.title}</h2>
            <p className="text-muted-foreground mt-1">{tr.subtitle}</p>
          </div>

          <Card className="surface rounded-2xl shadow-xl">
            <CardContent className="p-6 space-y-4">
              {err && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{err}</div>}

              <div className="space-y-1">
                <label className="text-sm text-muted-foreground">{tr.name} {tr.required}</label>
                <Input value={name} onChange={e=>setName(e.target.value)} placeholder={lang==="ko"?"홍길동":"Jane Doe"} />
              </div>

              <div className="space-y-1">
                <label className="text-sm text-muted-foreground">{tr.email} {tr.required}</label>
                <Input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" />
              </div>

              <div className="space-y-1">
                <label className="text-sm text-muted-foreground">{tr.password} {tr.required}</label>
                <Input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder={lang==="ko"?"8자 이상, 영문/숫자 포함":"8+ characters with letters & numbers"} />
              </div>

              <div className="space-y-1">
                <label className="text-sm text-muted-foreground">{tr.password2} {tr.required}</label>
                <Input type="password" value={pw2} onChange={e=>setPw2(e.target.value)} placeholder={lang==="ko"?"비밀번호 확인":"Confirm password"} />
              </div>

              <div className="h-px bg-border my-2" />

              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" checked={agreeT} onChange={e=>setAgreeT(e.target.checked)} className="mt-1"/>
                <span>{tr.agreeTos} <a href="/terms" className="text-accent underline" target="_blank" rel="noreferrer">{tr.tos}</a></span>
              </label>
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" checked={agreeP} onChange={e=>setAgreeP(e.target.checked)} className="mt-1"/>
                <span>{tr.agreePrivacy} <a href="/privacy" className="text-accent underline" target="_blank" rel="noreferrer">{tr.privacy}</a></span>
              </label>
              {lang==="ko" && (
                <label className="flex items-start gap-2 text-sm">
                  <input type="checkbox" checked={agreeAge} onChange={e=>setAgreeAge(e.target.checked)} className="mt-1"/>
                  <span>{tr.agreeAge}</span>
                </label>
              )}
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" checked={agreeM} onChange={e=>setAgreeM(e.target.checked)} className="mt-1"/>
                <span>{tr.agreeMarketing}</span>
              </label>

              <Button onClick={submit} disabled={loading} className="w-full h-12 btn-accent">
                {loading ? "Processing..." : tr.signup}
              </Button>

              <div className="h-px bg-slate-200 my-2" />
              <div className="text-center text-sm text-slate-500">{tr.or}</div>

              {/* SNS 간편가입: 전화번호는 공급자 콜백에서만 취득 */}
              <div className="space-y-3">
                <button onClick={()=>social("kakao")}  className="w-full h-12 rounded-xl bg-[#FEE500] text-[#191600] font-bold">{tr.startKakao}</button>
                <button onClick={()=>social("naver")}  className="w-full h-12 rounded-xl bg-[#03C75A] text-white font-bold">{tr.startNaver}</button>
                <button onClick={()=>social("google")} className="w-full h-12 rounded-xl bg-white text-slate-700 font-semibold border border-slate-300">{tr.startGoogle}</button>
                {/* <button onClick={()=>social("facebook")} className="w-full h-12 rounded-xl bg-[#1877F2] text-white font-semibold">{tr.startFacebook}</button> */}
              </div>

              <div className="text-center text-sm text-slate-500">
                {tr.haveAccount} <a href={`/login?lang=${lang}`} className="text-accent underline">{tr.login}</a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* 상단 언어 스위처 */
function LangSwitcher({value,onChange}:{value:Lang; onChange:(l:Lang)=>void}){
  const options:{code:Lang;label:string;flag:string}[] = [
    {code:"en",label:"English",flag:"🇺🇸"},
    {code:"ko",label:"한국어",flag:"🇰🇷"},
    {code:"ja",label:"日本語",flag:"🇯🇵"},
    {code:"zh",label:"中文",flag:"🇨🇳"},
    {code:"es",label:"Español",flag:"🇪🇸"},
    {code:"fr",label:"Français",flag:"🇫🇷"},
    {code:"de",label:"Deutsch",flag:"🇩🇪"},
    {code:"pt",label:"Português",flag:"🇵🇹"},
    {code:"ru",label:"Русский",flag:"🇷🇺"},
    {code:"ar",label:"العربية",flag:"🇸🇦"},
    {code:"it",label:"Italiano",flag:"🇮🇹"},
    {code:"nl",label:"Nederlands",flag:"🇳🇱"},
  ];
  const [open,setOpen]=useState(false);
  const cur=options.find(o=>o.code===value)||options[0];
  return (
    <div className="relative">
      <button onClick={()=>setOpen(o=>!o)} className="h-9 px-3 rounded-xl border border-slate-200 bg-white text-slate-700">
        <span className="mr-2">{cur.flag}</span>{cur.label}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white shadow-xl z-50">
          {options.map(o=>(
            <button key={o.code}
              onClick={()=>{ onChange(o.code); setOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 ${o.code===value?'font-semibold text-slate-900':'text-slate-700'}`}>
              <span className="text-xl">{o.flag}</span>
              <span className="flex-1">{o.label}</span>
              {o.code===value && <span className="text-accent">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
