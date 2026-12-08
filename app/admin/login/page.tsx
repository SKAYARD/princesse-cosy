"use client";
import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form className="login" action={action}>
      <h1>Connexion</h1>
      {state?.error && <div className="msg err">{state.error}</div>}
      <label>Mot de passe</label>
      <input type="password" name="password" autoComplete="current-password" required autoFocus />
      <label>Code à 6 chiffres (application d&apos;authentification)</label>
      <input type="text" name="code" inputMode="numeric" pattern="[0-9 ]*" autoComplete="one-time-code" placeholder="123 456" />
      <button disabled={pending}>{pending ? "Vérification…" : "Se connecter"}</button>
      <p className="muted" style={{ marginTop: 12 }}>Accès réservé. Les tentatives sont journalisées.</p>
    </form>
  );
}
