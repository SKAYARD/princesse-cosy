import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    const legacy: Record<string, string> = { suivi: "/suivi", livraison: "/livraison", retours: "/retours", tailles: "/tailles", confidentialite: "/confidentialite", cgv: "/cgv", cgu: "/cgu", "mentions-legales": "/mentions-legales" };
    return [
      ...Object.entries(legacy).map(([k, v]) => ({ source: `/pages/princesse-cosy-${k}`, destination: v, permanent: true })),
      { source: "/pages/contact", destination: "/contact", permanent: true },
      { source: "/cart", destination: "/?panier=1", permanent: false },
      { source: "/products/:path*", destination: "/", permanent: true },
      { source: "/collections/:path*", destination: "/", permanent: true },
      // Liens des anciens e-mails Shopify (suivi de commande, compte) → page de suivi
      { source: "/_t/:path*", destination: "/suivi", permanent: false },
      { source: "/account/:path*", destination: "/suivi", permanent: false },
      { source: "/account", destination: "/suivi", permanent: false },
      { source: "/orders/:path*", destination: "/suivi", permanent: false },
      { source: "/checkouts/:path*", destination: "/?panier=1", permanent: false },
      { source: "/policies/:path*", destination: "/cgv", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
