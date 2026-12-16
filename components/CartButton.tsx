"use client";
import { useCart } from "@/lib/cart-store";
import { useLang } from "@/lib/lang-context";

export function CartButton() {
  const { count, setOpen } = useCart();
  const { t, href } = useLang();
  return (
    <a className="ct" href={href("/?panier=1")} aria-label={t.cart} onClick={(e) => { e.preventDefault(); setOpen(true); }}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
      {count > 0 && <em>{count}</em>}
    </a>
  );
}
