import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/lib/cart-store";
import { CartDrawer } from "@/components/CartDrawer";
import { Track } from "@/components/Track";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.princessecosy.com").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Princesse Cosy — Peignoir chauffant de princesse", template: "%s · Princesse Cosy" },
  description: "Le peignoir chauffant Princesse Cosy : chaud en 60 secondes, 3 niveaux de chauffe, télécommande et prise incluses. Livraison offerte, retours 30 jours.",
  icons: { icon: "/favicon.png" },
  openGraph: { type: "website", locale: "fr_FR", siteName: "Princesse Cosy", title: "Princesse Cosy — Peignoir chauffant de princesse", description: "Chaud en 60 secondes. Des modèles de conte, enveloppés de sherpa chauffante.", images: ["/img/peignoir-blanche-neige.webp"] },
};
export const viewport: Viewport = { themeColor: "#6e2346", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://js.stripe.com" />
        <link rel="dns-prefetch" href="https://js.stripe.com" />
        <link rel="preconnect" href="https://m.stripe.network" />
        <link rel="preconnect" href="https://api.stripe.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Figtree:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <CartProvider>
          <main>{children}</main>
          <CartDrawer />
          <Track />
        </CartProvider>
      </body>
    </html>
  );
}
