import type { Metadata } from "next";
import Link from "next/link";
import { Checkout } from "@/components/Checkout";
import { CartButton } from "@/components/CartButton";

export const metadata: Metadata = { title: "Paiement · Princesse Cosy", robots: { index: false } };

export default function PaiementPage() {
  return (
    <div className="pcz ck-page">
      <header className="ck-head">
        <Link href="/" className="ck-logo" aria-label="Princesse Cosy">
          <img src="https://cdn.shopify.com/s/files/1/1106/5478/3826/files/princesse-cosy-logo-paiement.png?v=1791839228" alt="Princesse Cosy" width={272} height={60} />
        </Link>
        <CartButton />
      </header>
      <Checkout />
    </div>
  );
}
