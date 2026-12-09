"use client";
import { loadStripe } from "@stripe/stripe-js";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { type CartInput, type RobeId, priceCart, robeById } from "@/lib/catalog";

const KEY = "pc_cart_v1";
const EMPTY: CartInput = { robes: [], powerbanks: 0, protection: false, guarantee: false };
export const MAX_ROBES = 3;

function clean(c: Partial<CartInput> | null | undefined): CartInput {
  const robes = (Array.isArray(c?.robes) ? c!.robes : []).filter((r): r is RobeId => !!robeById(String(r))).slice(0, MAX_ROBES);
  const powerbanks = Math.max(0, Math.min(robes.length, Math.floor(Number(c?.powerbanks) || 0)));
  return { robes, powerbanks, protection: robes.length > 0 && !!c?.protection, guarantee: robes.length > 0 && !!c?.guarantee };
}

interface Ctx {
  cart: CartInput;
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  update: (fn: (c: CartInput) => Partial<CartInput>) => void;
  addSelection: (robes: RobeId[], powerbanks: number) => void;
  priced: ReturnType<typeof priceCart> | null;
}
const C = createContext<Ctx | null>(null);

/** Stripe.js est chargé en tâche de fond dès l'arrivée sur le site : la page de paiement s'ouvre alors sans attente. */
export const stripePromise = typeof window !== "undefined" ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "") : null;

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartInput>(EMPTY);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setCart(clean(JSON.parse(raw)));
    } catch {}
    try {
      if (new URLSearchParams(location.search).get("panier") === "1") {
        setOpen(true);
        history.replaceState(null, "", location.pathname);
      }
    } catch {}
  }, []);
  const save = useCallback((c: CartInput) => {
    setCart(c);
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
  }, []);
  const update = useCallback((fn: (c: CartInput) => Partial<CartInput>) => {
    setCart((prev) => {
      const next = clean({ ...prev, ...fn(prev) });
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);
  const addSelection = useCallback((robes: RobeId[], powerbanks: number) => {
    setCart((prev) => {
      // On ajoute à la sélection existante ; au-delà de 3 peignoirs, la nouvelle sélection remplace l'ancienne.
      const merged = prev.robes.length + robes.length <= MAX_ROBES ? { robes: [...prev.robes, ...robes], powerbanks: prev.powerbanks + powerbanks } : { robes, powerbanks };
      const next = clean({ ...prev, ...merged });
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
    setOpen(true);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const priced = useMemo(() => (cart.robes.length ? priceCart(cart) : null), [cart]);
  const count = cart.robes.length + cart.powerbanks;
  const value = useMemo(() => ({ cart, count, open, setOpen, update, addSelection, priced }), [cart, count, open, update, addSelection, priced]);
  void save;
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useCart() {
  const v = useContext(C);
  if (!v) throw new Error("useCart hors CartProvider");
  return v;
}
