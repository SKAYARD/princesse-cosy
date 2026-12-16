import { notFound } from "next/navigation";
import { getPages } from "@/lib/pages";
import { PageShell, Cards } from "@/components/PageShell";
import type { Lang } from "@/lib/i18n";

export function InfoPageFor(slug: string, lang: Lang) {
  const p = getPages(lang)[slug];
  if (!p) notFound();
  return (
    <PageShell lang={lang} title={p.title} subtitle={p.subtitle}>
      <Cards html={p.html} />
    </PageShell>
  );
}
