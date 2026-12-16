"use client";
import { usePathname } from "next/navigation";
import { href, langOf, LANG_NAMES, LANGS, prefix, type Lang } from "@/lib/i18n";

/** Menu déroulant de langue qui garde la page en cours. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const path = usePathname() || "/";
  const cur = langOf(path);
  const base = cur === "fr" ? path : path.slice(prefix(cur).length) || "/";
  return (
    <span className="lg">
      <select value={lang} aria-label="Langue / Language" onChange={(e) => { location.href = href(base, e.target.value as Lang); }}>
        {LANGS.map((l) => <option key={l} value={l}>{LANG_NAMES[l]}</option>)}
      </select>
    </span>
  );
}
