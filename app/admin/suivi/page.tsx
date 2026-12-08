import { requireAdmin } from "@/lib/admin-guard";
import { ImportUI } from "./ui";

export const dynamic = "force-dynamic";

export default async function SuiviPage() {
  await requireAdmin();
  return (
    <>
      <h1>Importer les numéros de suivi</h1>
      <p className="muted">Déposez le fichier envoyé par le fournisseur (Excel ou CSV) ou collez les lignes. Le site retrouve chaque commande (par numéro PC-xxxx ou par e-mail), vous montre un aperçu, puis enregistre les suivis et envoie l&apos;e-mail « votre peignoir est en route » à chaque cliente.</p>
      <ImportUI />
    </>
  );
}
