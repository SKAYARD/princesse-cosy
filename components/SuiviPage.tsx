import { PageShell } from "@/components/PageShell";
import { TrackForm } from "@/app/(fr)/suivi/TrackForm";
import { href, t, type Lang } from "@/lib/i18n";

export function SuiviPage({ lang }: { lang: Lang }) {
  const d = t(lang);
  return (
    <PageShell lang={lang} title={d.suiviTitle} subtitle={d.suiviSub}>
      <div className="card">
        <h2>{d.whereParcel}</h2>
        <p>{d.enterNumber}</p>
        <TrackForm />
      </div>
      <div className="card">
        <h2>{d.stepsTitle}</h2>
        <ol>
          <li><strong>{d.st1[0]}</strong>{d.st1[1]}</li>
          <li><strong>{d.st2[0]}</strong>{d.st2[1]}</li>
          <li><strong>{d.st3[0]}</strong>{d.st3[1]}</li>
        </ol>
      </div>
      <div className="card">
        <h2>{d.noEmailTitle}</h2>
        <p>{d.noEmailP}</p>
        <p>{d.delaysSee[0]}<a href={href("/livraison", lang)}>{d.delaysSee[1]}</a>{d.delaysSee[2]}</p>
      </div>
    </PageShell>
  );
}
