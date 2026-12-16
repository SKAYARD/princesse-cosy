import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CONTACT_EMAIL } from "@/lib/catalog";
import { href, t, type Lang } from "@/lib/i18n";

export function PageShell({ title, subtitle, children, question = true, lang = "fr" }: { title: string; subtitle?: string; children: ReactNode; question?: boolean; lang?: Lang }) {
  const d = t(lang);
  return (
    <>
      <div className="pcp">
        <Header lang={lang} />
        <div className="pg">
          <a className="bk" href={href("/", lang)}>{d.backToShop}</a>
          <h1>{title}</h1>
          {subtitle && <p className="sbt">{subtitle}</p>}
          {children}
          {question && <div className="qn">{d.question} <a href={`mailto:${CONTACT_EMAIL}`}><strong>{CONTACT_EMAIL}</strong></a>. {d.answerTime}</div>}
        </div>
      </div>
      <Footer lang={lang} />
    </>
  );
}

/** Découpe un contenu HTML en cartes à chaque <h2>, comme l'ancien gabarit Shopify. */
export function Cards({ html }: { html: string }) {
  const parts = html.split("<h2");
  return (
    <>
      {parts.map((p, i) => {
        if (i === 0) {
          if (!p.replace(/<[^>]+>/g, "").trim()) return null;
          return <div className="card" key={i} dangerouslySetInnerHTML={{ __html: p }} />;
        }
        return <div className="card" key={i} dangerouslySetInnerHTML={{ __html: "<h2" + p }} />;
      })}
    </>
  );
}
