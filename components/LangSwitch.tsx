"use client";
import { usePathname } from "next/navigation";
import { href, type Lang } from "@/lib/i18n";

/** Menu déroulant de langue (FR / ES) qui garde la page en cours. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const path = usePathname() || "/";
  const base = lang === "es" ? path.replace(/^\/es(?=\/|$)/, "") || "/" : path;
  return (
    <span className="lg">
      <select value={lang} aria-label="Langue / Idioma" onChange={(e) => { location.href = href(base, e.target.value as Lang); }}>
        <option value="fr">🇫🇷 Français</option>
        <option value="es">🇪🇸 Español</option>
      </select>
    </span>
  );
}
