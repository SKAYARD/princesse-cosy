"use client";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { DEFAULT_LANG, DICT, href as mkHref, type Dict, type Lang } from "./i18n";

/** Mémorise le choix explicite de langue (prioritaire sur la détection par pays). */
export function rememberLang(lang: Lang) {
  try { document.cookie = `pc_lang=${lang}; path=/; max-age=31536000; samesite=lax`; } catch {}
}

const C = createContext<Lang>(DEFAULT_LANG);

/** Langue des composants client d'une arborescence (layout (fr) ou /es). */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <C.Provider value={lang}>{children}</C.Provider>;
}

export function useLang(): { lang: Lang; t: Dict; href: (path: string) => string } {
  const lang = useContext(C);
  return { lang, t: DICT[lang], href: (p) => mkHref(p, lang) };
}
