"use client";
import { useActionState } from "react";
import { generateAction, type ConfigState } from "./actions";

export function ConfigUI() {
  const [s, act, pending] = useActionState(generateAction, {} as ConfigState);
  if (s.hash) {
    return (
      <div className="box">
        <div className="msg ok">Copiez ces deux valeurs dans Vercel → Settings → Environment Variables, puis redéployez.</div>
        <p><strong>ADMIN_PASSWORD_HASH</strong><br /><code style={{ wordBreak: "break-all" }}>{s.hash}</code></p>
        <p><strong>ADMIN_TOTP_SECRET</strong><br /><code>{s.secret}</code></p>
        <p><strong>Double authentification</strong> : scannez ce QR code avec Google Authenticator, Authy ou l&apos;app Mots de passe de l&apos;iPhone. Il vous donnera le code à 6 chiffres demandé à chaque connexion.</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.qr} alt="QR code 2FA" width={220} height={220} style={{ display: "block", background: "#fff", padding: 8, borderRadius: 8 }} />
        <p className="muted">Si vous ne pouvez pas scanner, saisissez la clé manuellement : <code>{s.secret}</code></p>
      </div>
    );
  }
  return (
    <form action={act} className="box">
      {s.error && <div className="msg err">{s.error}</div>}
      <p><label>Mot de passe admin (12 caractères minimum)<br /><input type="password" name="password" minLength={12} required autoComplete="new-password" style={{ width: "100%" }} /></label></p>
      <button disabled={pending}>{pending ? "Génération…" : "Générer la configuration"}</button>
    </form>
  );
}
