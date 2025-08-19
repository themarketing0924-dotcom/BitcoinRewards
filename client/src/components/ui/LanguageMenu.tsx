// client/src/components/ui/LanguageMenu.tsx
import React from "react";
import LangLink from "@/components/LangLink";

const FLAG_BY_LOCALE: Record<string, string> = {
  en: "us", ko: "kr", es: "es", fr: "fr", de: "de",
  ja: "jp", zh: "cn", pt: "pt", ru: "ru", ar: "sa",
  it: "it", nl: "nl",
};

// ✅ 오른쪽 텍스트(label)는 “지금 쓰는 그대로” 유지
const LANGS = [
  { code: "en", label: "영어" },
  { code: "ko", label: "한국어" },
  { code: "es", label: "스페인어" },
  { code: "fr", label: "프랑스어" },
  { code: "de", label: "독일어" },
  { code: "ja", label: "일본어" },
  { code: "zh", label: "중국어" },
  { code: "pt", label: "포르투갈어" },
  { code: "ru", label: "러시아어" },
  { code: "ar", label: "아랍어" },
  { code: "it", label: "이탈리아어" },
  { code: "nl", label: "네덜란드어" },
];

export default function LanguageMenu() {
  return (
    <div className="mt-2 w-56 rounded-md bg-[#0d1220] p-2 ring-1 ring-black/10">
      {LANGS.map(({ code, label }) => {
        const flag = FLAG_BY_LOCALE[code] ?? "us";
        return (
          <LangLink
            key={code}
            to={location.pathname}
            locale={code} // LangLink 본체에도 locale 전달(문제 방지)
            className="flex items-center gap-2 px-3 py-2 hover:bg-white/5 rounded"
          >
            {/* 좌: 국기 아이콘 */}
            <span className={`fi fi-${flag} rounded-full`} />
            {/* 우: 기존 텍스트 그대로 */}
            <span>{label}</span>
          </LangLink>
        );
      })}
    </div>
  );
}
