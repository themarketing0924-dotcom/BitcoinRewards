// client/src/components/LangLink.tsx
import React, { PropsWithChildren } from "react";
import { Link, LinkProps } from "react-router-dom";
import { buildUrlWithLang } from "@/lib/lang";
import "flag-icons/css/flag-icons.min.css"; // ★ 국기 CSS

type Props = LinkProps & {
  params?: Record<string, string>;
  /** 'ko' | 'en' | 'ja' | 'zh' | ...  */
  locale?: string;
  /** 기본값: locale 있으면 true */
  withFlag?: boolean;
  /** 국기 강제 지정시(예: ar→'ae' 사용) */
  flagOverride?: string; // 'us' | 'kr' | 'jp'...
  className?: string;
};

const FLAG_BY_LOCALE: Record<string, string> = {
  en: "us",
  ko: "kr",
  es: "es",
  fr: "fr",
  de: "de",
  ja: "jp",
  zh: "cn",
  pt: "pt",
  ru: "ru",
  ar: "sa", // 필요하면 'ae'로 바꾸세요
  it: "it",
  nl: "nl",
};

export default function LangLink({
  to,
  params,
  locale,
  withFlag,
  flagOverride,
  className,
  children,
  ...rest
}: PropsWithChildren<Props>) {
  const href = typeof to === "string" ? buildUrlWithLang(to, params) : to;
  const showFlag = withFlag ?? !!locale;
  const flag = flagOverride ?? (locale ? FLAG_BY_LOCALE[locale.toLowerCase()] : undefined);

  return (
    <Link
      to={href}
      {...rest}
      className={`flex items-center gap-2 px-3 py-2 hover:bg-white/5 rounded ${className ?? ""}`}
    >
      {showFlag && flag ? <span className={`fi fi-${flag} rounded-full`} /> : null}
      <span>{children}</span>
    </Link>
  );
}
