import type { ReactNode } from "react";
import Link from "next/link";
import "./admin.css";
import { isAdmin } from "@/lib/auth";

export const metadata = { title: "Admin · Princesse Cosy", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const logged = await isAdmin();
  return (
    <div className="adm">
      <div className="top">
        <Link className="br" href="/admin">Princesse Cosy · Admin</Link>
        {logged && (
          <nav>
            <Link href="/admin">Commandes</Link>
            <Link href="/admin/statistiques">Statistiques</Link>
            <a href="/admin/export?type=fournisseur">Export fournisseur</a>
            <Link href="/admin/suivi">Importer les suivis</Link>
            <a href="/admin/export">Export CSV</a>
            <Link href="/" target="_blank">Voir le site</Link>
          </nav>
        )}
        <span className="sp" />
        {logged && <a href="/admin/logout" style={{ color: "#f2d7e2", fontSize: 13 }}>Déconnexion</a>}
      </div>
      <div className="wrap">{children}</div>
    </div>
  );
}
