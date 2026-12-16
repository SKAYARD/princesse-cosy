import Link from "next/link";
import { Checkout } from "@/components/Checkout";
import { CartButton } from "@/components/CartButton";
import type { Lang } from "@/lib/i18n";

export function PaiementPage({ lang }: { lang: Lang }) {
  return (
    <div className="pcz ck-page">
      <header className="ck-head">
        <Link href={lang === "fr" ? "/" : `/${lang}`} className="ck-logo" aria-label="Princesse Cosy">
          <img src="https://cdn.shopify.com/s/files/1/1106/5478/3826/files/princesse-cosy-logo-cadre.png?v=1791839598" alt="Princesse Cosy" width={240} height={80} />
        </Link>
        <CartButton />
      </header>
      <Checkout />
    </div>
  );
}
