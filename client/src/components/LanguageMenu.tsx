import { setLang } from "@/lib/lang";

function onPickLanguage(code: string) {
  const norm = setLang(code);                // 1) localStorage/html.lang 세팅
  const u = new URL(window.location.href);   // 2) 주소에도 lang 반영
  u.searchParams.set("lang", norm);
  window.history.replaceState(null, "", u.toString());
  // i18n 사용 중이라면 즉시 문자열도 바뀜 (setLang 안에서 처리)
}
