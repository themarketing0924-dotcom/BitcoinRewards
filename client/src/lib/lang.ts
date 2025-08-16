// client/src/lib/lang.ts
export const normalizeLang = (raw?: string) => {
  const v = (raw || localStorage.getItem("lang") || navigator.language || "en").toLowerCase();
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

export const getLangFromUrl = () =>
  normalizeLang(new URLSearchParams(window.location.search).get("lang") || undefined);

export const getLang = () => normalizeLang();

export const setLang = (code: string) => {
  const norm = normalizeLang(code);
  localStorage.setItem("lang", norm);
  document.documentElement.lang = norm;
  document.documentElement.dir = norm === "ar" ? "rtl" : "ltr";
  // i18next도 쓰는 경우 동기화
  // @ts-ignore
  if (window.i18next?.changeLanguage) window.i18next.changeLanguage(norm);
  return norm;
};

export const buildUrlWithLang = (to: string, params?: Record<string,string>) => {
  const url = new URL(to, window.location.origin);
  url.searchParams.set("lang", getLangFromUrl() || getLang());
  if (params) for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url.pathname + url.search;
};
