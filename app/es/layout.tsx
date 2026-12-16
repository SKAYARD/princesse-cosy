import type { Metadata } from "next";
import type { ReactNode } from "react";
import { t } from "@/lib/i18n";
import { CartDrawer } from "@/components/CartDrawer";
import { Track } from "@/components/Track";
import { LangProvider } from "@/lib/lang-context";

const d = t("es");
export const metadata: Metadata = {
  title: { absolute: d.metaTitle, template: "%s · Princesse Cosy" },
  description: d.metaDesc,
  alternates: { canonical: "/es", languages: { fr: "/", es: "/es" } },
  openGraph: { type: "website", locale: "es_ES", siteName: "Princesse Cosy", title: d.metaTitle, description: d.ogDesc, images: ["/img/peignoir-blanche-neige.webp"] },
};

/** Version espagnole du site : mêmes composants, textes en espagnol. */
export default function EsLayout({ children }: { children: ReactNode }) {
  return (
    <LangProvider lang="es">
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="es"' }} />
      {children}
      <CartDrawer />
      <Track />
    </LangProvider>
  );
}
