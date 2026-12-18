import { NextRequest, NextResponse } from "next/server";

/**
 * Langue automatique selon le pays du visiteur (géolocalisation IP fournie par Vercel),
 * sur la page d'accueil uniquement. Un choix explicite (menu de langue → cookie pc_lang) a priorité.
 * France et pays non listés → français.
 */
const BY_COUNTRY: Record<string, string> = {
  ES: "es", AD: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es",
  IT: "it", SM: "it", VA: "it",
  DE: "de", AT: "de",
  GB: "en", IE: "en", US: "en", CA: "en", AU: "en", NZ: "en",
};

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname !== "/") return NextResponse.next();
  const cookie = req.cookies.get("pc_lang")?.value;
  const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();
  const lang = cookie ?? BY_COUNTRY[country];
  if (!lang || lang === "fr") return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/${lang}`;
  return NextResponse.redirect(url, 307);
}

export const config = { matcher: ["/"] };
