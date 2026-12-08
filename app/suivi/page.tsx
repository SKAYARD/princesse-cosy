import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { TrackForm } from "./TrackForm";

export const metadata: Metadata = { title: "Suivre ma commande" };

export default function Suivi() {
  return (
    <PageShell title="Suivre ma commande" subtitle="Suivez votre peignoir jusqu'à votre porte.">
      <div className="card">
        <h2>Où est mon colis ?</h2>
        <p>Entrez votre numéro de commande (il commence par PC-) et l&apos;adresse e-mail utilisée lors de l&apos;achat.</p>
        <TrackForm />
      </div>
      <div className="card">
        <h2>Les étapes</h2>
        <ol>
          <li><strong>Commande confirmée :</strong> vous recevez un e-mail de confirmation tout de suite.</li>
          <li><strong>Expédition :</strong> votre peignoir est terminé, contrôlé et expédié sous 2 semaines. Vous recevez alors un e-mail avec votre numéro de suivi.</li>
          <li><strong>Livraison :</strong> 6 à 9 jours ouvrés après l&apos;expédition, selon le pays.</li>
        </ol>
      </div>
      <div className="card">
        <h2>Vous ne trouvez pas votre e-mail ?</h2>
        <p>Écrivez-nous à contact@princessecosy.com avec votre numéro de commande et l&apos;adresse e-mail utilisée : nous vous renvoyons votre lien de suivi sous un jour ouvré.</p>
        <p>Pour les délais, consultez la page <a href="/livraison">Livraison</a>.</p>
      </div>
    </PageShell>
  );
}
