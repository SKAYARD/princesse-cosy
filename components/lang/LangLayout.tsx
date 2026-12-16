import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LOCALE, t, type Lang } from "@/lib/i18n";
import { CartDrawer } from "@/components/CartDrawer";
import { Track } from "@/components/Track";
import { LangProvider } from "@/lib/lang-context";

export function langMetadata(lang: Lang): Metadata {
  const d = t(lang);
  return {
    title: { absolute: d.metaTitle, template: "%s · Princesse Cosy" },
    description: d.metaDesc,
    alternates: { canonical: `/${lang}`, languages: { fr: "/", es: "/es", it: "/it", de: "/de", en: "/en" } },
    openGraph: { type: "website", locale: LOCALE[lang].replace("-", "_"), siteName: "Princesse Cosy", title: d.metaTitle, description: d.ogDesc, images: ["/img/peignoir-blanche-neige.webp"] },
  };
}

/** Versions traduites du site (/es, /it, /de, /en) : mêmes composants, textes traduits. */
export function LangLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <LangProvider lang={lang}>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(lang)}` }} />
      {children}
      <CartDrawer />
      <Track />
    </LangProvider>
  );
}
