import { CartButton } from "./CartButton";

/** En-tête : `landing` = dans la page d'accueil (.hd), sinon en-tête des pages (.pch). */
export function Header({ landing = false }: { landing?: boolean }) {
  const cls = landing ? "hd" : "pch";
  return (
    <div className={cls}>
      <a className="brand" href="/">Princesse <i>Cosy</i></a>
      <div className="nav">
        <a className="tr" href="/suivi">Suivre ma commande</a>
        <CartButton />
      </div>
    </div>
  );
}
