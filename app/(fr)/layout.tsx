import type { ReactNode } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { Track } from "@/components/Track";
import { LangProvider } from "@/lib/lang-context";

/** Site public en français (racine). */
export default function FrLayout({ children }: { children: ReactNode }) {
  return (
    <LangProvider lang="fr">
      {children}
      <CartDrawer />
      <Track />
    </LangProvider>
  );
}
