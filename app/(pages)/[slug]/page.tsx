import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PAGES } from "@/lib/pages";
import { PageShell, Cards } from "@/components/PageShell";

export function generateStaticParams() { return Object.keys(PAGES).map((slug) => ({ slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = PAGES[(await params).slug];
  return { title: p?.title ?? "Page" };
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = PAGES[(await params).slug];
  if (!p) notFound();
  return (
    <PageShell title={p.title} subtitle={p.subtitle}>
      <Cards html={p.html} />
    </PageShell>
  );
}
