import { PaymentIcons } from "./PaymentIcons";
import { href, t, type Lang } from "@/lib/i18n";

export function Footer({ lang = "fr" }: { lang?: Lang }) {
  const d = t(lang);
  const h = (p: string) => href(p, lang);
  return (
    <footer className="pcf"><div className="w">
      <div className="g">
        <div><a className="br" href={h("/")}>Princesse Cosy</a><p>{d.footerTagline}</p></div>
        <div><b>{d.help}</b><a href={h("/suivi")}>{d.trackOrder}</a><a href={h("/livraison")}>{d.shipping}</a><a href={h("/retours")}>{d.returns}</a><a href={h("/tailles")}>{d.sizeGuide}</a><a href={h("/contact")}>{d.contact}</a></div>
        <div><b>{d.legal}</b><a href={h("/confidentialite")}>{d.privacy}</a><a href={h("/cgv")}>{d.terms}</a><a href={h("/cgu")}>{d.tou}</a><a href={h("/mentions-legales")}>{d.legalNotice}</a></div>
      </div>
      <div className="pay"><PaymentIcons /></div>
      <p className="cp">© {new Date().getFullYear()} Princesse Cosy · <a href={lang === "es" ? "/" : "/es"} hrefLang={lang === "es" ? "fr" : "es"}>{d.switchLang}</a></p>
    </div></footer>
  );
}
