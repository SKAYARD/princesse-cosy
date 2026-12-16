import type { Metadata } from "next";
import { PAGES } from "@/lib/pages";
import { InfoPageFor } from "@/components/InfoPage";

export function generateStaticParams() { return Object.keys(PAGES).map((slug) => ({ slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = PAGES[(await params).slug];
  return { title: p?.title ?? "Page" };
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) { return InfoPageFor((await params).slug, "fr"); }
