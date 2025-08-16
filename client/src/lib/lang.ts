// client/src/lib/lang.ts
export type Lang = "en" | "ko" | "es" | "fr" | "de" | "ja" | "zh" | "pt" | "ru" | "ar" | "it" | "nl";

export const RTL: Record<Lang, boolean> = { ar: true } as any;

export function applyLang(code: Lang) {
  const dir = RTL[code] ? "rtl" : "ltr";
  document.documentElement.lang = code;
  document.documentElement.dir = dir;
  localStorage.setItem("lang", code);
}

export function initLang(defaultLang: Lang = "en"): Lang {
  const url = new URL(window.location.href);
  const q = (url.searchParams.get("lang") || "").toLowerCase() as Lang;
  const saved = (localStorage.getItem("lang") || "").toLowerCase() as Lang;
  const lang = (q || saved || defaultLang) as Lang;
  applyLang(lang);
  return lang;
}
