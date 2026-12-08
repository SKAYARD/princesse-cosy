"use client";
import { useEffect } from "react";
import { useCart } from "@/lib/cart-store";

/** Vide le panier après un paiement réussi. */
export function ClearCart() {
  const { update } = useCart();
  useEffect(() => { update(() => ({ robes: [], powerbanks: 0, protection: false, guarantee: false })); }, [update]);
  return null;
}
