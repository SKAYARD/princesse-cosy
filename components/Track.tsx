"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const KEY = "pc_sid";
function sid(): string {
  try {
    let s = sessionStorage.getItem(KEY);
    if (!s) { s = Array.from(crypto.getRandomValues(new Uint8Array(12))).map((b) => b.toString(36).padStart(2, "0")).join("").slice(0, 24); sessionStorage.setItem(KEY, s); }
    return s;
  } catch { return "anon0000"; }
}
let firstRef: string | null = null;
let firstQs: string | null = null;

/** Envoie un événement de mesure (sans cookie). */
export function track(type: "view" | "add_to_cart" | "begin_checkout", value?: number) {
  try {
    if (firstRef === null) { firstRef = document.referrer || ""; firstQs = location.search || ""; }
    const body = JSON.stringify({ type, sid: sid(), path: location.pathname, ref: firstRef, qs: firstQs, value });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/hit", new Blob([body], { type: "application/json" }));
    else fetch("/api/hit", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
  } catch {}
}

export function Track() {
  const path = usePathname();
  useEffect(() => { if (!path.startsWith("/admin")) track("view"); }, [path]);
  return null;
}
