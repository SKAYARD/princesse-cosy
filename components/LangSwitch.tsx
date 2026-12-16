"use client";
import { usePathname } from "next/navigation";
import { href, type Lang } from "@/lib/i18n";

/** Bascule FR ⇄ ES en gardant la page en cours. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const path = usePathname() || "/";
  const base = lang === "es" ? path.replace(/^\/es(?=\/|$)/, "") || "/" : path;
  const other: Lang = lang === "es" ? "fr" : "es";
  const target = href(base, other);
  return (
    <a className="lg" href={target} hrefLang={other} lang={other} aria-label={other === "es" ? "Español" : "Français"} onClick={() => { try { document.cookie = `pc_lang=${other}; path=/; max-age=31536000; samesite=lax`; } catch {} }}>
      {other === "es" ? "ES" : "FR"}
    </a>
  );
}
