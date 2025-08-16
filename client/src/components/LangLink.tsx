// client/src/components/LangLink.tsx
import { Link, LinkProps } from "react-router-dom";
import { buildUrlWithLang } from "@/lib/lang";

type Props = LinkProps & { params?: Record<string, string> };

export default function LangLink({ to, params, ...rest }: Props) {
  const href =
    typeof to === "string" ? buildUrlWithLang(to, params) : to; // 객체 to는 그대로 사용
  return <Link to={href} {...rest} />;
}
