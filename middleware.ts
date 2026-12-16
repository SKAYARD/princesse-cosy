import { NextRequest, NextResponse } from "next/server";

/**
 * Langue automatique sur la page d'accueil uniquement :
 * un visiteur dont le navigateur est en espagnol (et qui n'a pas choisi de langue) est envoyé sur /es.
 * Le choix explicite (bouton FR/ES, cookie pc_lang) a toujours priorité.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  if (pathname !== "/") return NextResponse.next();
  const cookie = req.cookies.get("pc_lang")?.value;
  let lang: string | undefined = cookie;
  if (!lang) {
    const al = (req.headers.get("accept-language") || "").toLowerCase();
    const first = al.split(",")[0]?.trim().split(";")[0] || "";
    if (first.startsWith("es")) lang = "es";
  }
  if (lang === "es") {
    const url = req.nextUrl.clone();
    url.pathname = "/es";
    url.search = search;
    return NextResponse.redirect(url, 307);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/"] };
