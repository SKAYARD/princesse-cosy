import { PageShell } from "@/components/PageShell";
import { ContactForm } from "@/app/(fr)/contact/ContactForm";
import { t, type Lang } from "@/lib/i18n";

export function ContactPage({ lang }: { lang: Lang }) {
  const d = t(lang);
  return (
    <PageShell lang={lang} title={d.contactTitle} subtitle={d.contactSub}>
      <div className="card"><ContactForm /></div>
    </PageShell>
  );
}
