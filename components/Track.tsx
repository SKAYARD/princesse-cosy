"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const KEY = "pc_sid";
const SESSION_MS = 30 * 60 * 1000; // comme Shopify : une session = 30 min sans activité, partagée entre les onglets
function sid(): string {
  try {
    const now = Date.now();
    const raw = localStorage.getItem(KEY);
    let s = "", at = 0;
    if (raw) { const i = raw.indexOf("."); s = raw.slice(0, i); at = Number(raw.slice(i + 1)) || 0; }
    if (!s || now - at > SESSION_MS) s = Array.from(crypto.getRandomValues(new Uint8Array(12))).map((b) => b.toString(36).padStart(2, "0")).join("").slice(0, 24);
    localStorage.setItem(KEY, `${s}.${now}`);
    return s;
  } catch { return "anon0000"; }
}

/** Vrai navigateur, page réellement affichée (pas un robot, pas un pré-chargement). */
function isRealVisit(): boolean {
  try {
    const n = navigator as Navigator & { webdriver?: boolean };
    if (n.webdriver) return false;
    if (/HeadlessChrome|PhantomJS|Electron/i.test(navigator.userAgent)) return false;
    if ((document as Document & { prerendering?: boolean }).prerendering) return false;
    if (document.visibilityState === "hidden") return false;
    return true;
  } catch { return true; }
}
let firstRef: string | null = null;
let firstQs: string | null = null;

/** Envoie un événement de mesure (sans cookie). */
export function track(type: "view" | "add_to_cart" | "begin_checkout", value?: number) {
  try {
    if (!isRealVisit()) return;
    if (firstRef === null) { firstRef = document.referrer || ""; firstQs = location.search || ""; }
    const body = JSON.stringify({ type, sid: sid(), path: location.pathname, ref: firstRef, qs: firstQs, value, sw: screen?.width, lang: navigator.language });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/hit", new Blob([body], { type: "application/json" }));
    else fetch("/api/hit", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
  } catch {}
}

export function Track() {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith("/admin")) return;
    // Page pré-chargée mais pas encore visible (Safari/Chrome) : on attend qu'elle soit affichée.
    if (document.visibilityState === "hidden" || (document as Document & { prerendering?: boolean }).prerendering) {
      const onVisible = () => { if (document.visibilityState === "visible") { document.removeEventListener("visibilitychange", onVisible); track("view"); } };
      document.addEventListener("visibilitychange", onVisible);
      return () => document.removeEventListener("visibilitychange", onVisible);
    }
    track("view");
  }, [path]);
  return null;
}
