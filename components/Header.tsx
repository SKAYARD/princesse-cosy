import { CartButton } from "./CartButton";
import { LangSwitch } from "./LangSwitch";
import { href, t, type Lang } from "@/lib/i18n";

/** En-tête : `landing` = dans la page d'accueil (.hd), sinon en-tête des pages (.pch). */
export function Header({ landing = false, lang = "fr" }: { landing?: boolean; lang?: Lang }) {
  const cls = landing ? "hd" : "pch";
  const d = t(lang);
  return (
    <div className={cls}>
      <a className="brand" href={href("/", lang)}>Princesse <i>Cosy</i></a>
      <div className="nav">
        <LangSwitch lang={lang} />
        <a className="tr" href={href("/suivi", lang)}>{d.trackOrder}</a>
        <CartButton />
      </div>
    </div>
  );
}
