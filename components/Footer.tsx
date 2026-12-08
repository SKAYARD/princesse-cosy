import { PaymentIcons } from "./PaymentIcons";

export function Footer() {
  return (
    <footer className="pcf"><div className="w">
      <div className="g">
        <div><a className="br" href="/">Princesse Cosy</a><p>Des peignoirs chauffants dignes d&apos;une princesse.</p></div>
        <div><b>AIDE</b><a href="/suivi">Suivre ma commande</a><a href="/livraison">Livraison</a><a href="/retours">Retours et échanges</a><a href="/tailles">Guide des tailles</a><a href="/contact">Contact</a></div>
        <div><b>LÉGAL</b><a href="/confidentialite">Politique de confidentialité</a><a href="/cgv">Conditions générales de vente</a><a href="/cgu">Conditions d&apos;utilisation</a><a href="/mentions-legales">Mentions légales</a></div>
      </div>
      <div className="pay"><PaymentIcons /></div>
      <p className="cp">© {new Date().getFullYear()} Princesse Cosy</p>
    </div></footer>
  );
}
