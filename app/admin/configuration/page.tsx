import { adminConfigured } from "@/lib/auth";
import { ConfigUI } from "./ui";

export const dynamic = "force-dynamic";

export default function ConfigPage() {
  const done = adminConfigured();
  return (
    <>
      <h1>Configuration de l&apos;admin</h1>
      {done ? (
        <div className="box"><div className="msg ok">L&apos;admin est configuré (mot de passe + double authentification). Cette page est désactivée.</div></div>
      ) : (
        <>
          <p className="muted">Première mise en route : choisissez un mot de passe. Le site génère l&apos;empreinte du mot de passe et la clé de double authentification à coller dans Vercel. Rien n&apos;est stocké ici.</p>
          <ConfigUI />
        </>
      )}
    </>
  );
}
