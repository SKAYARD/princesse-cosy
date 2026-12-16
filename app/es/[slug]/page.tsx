import type { Metadata } from "next";
import { PAGES_ES } from "@/lib/pages-es";
import { InfoPageFor } from "@/components/InfoPage";

export function generateStaticParams() { return Object.keys(PAGES_ES).map((slug) => ({ slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = PAGES_ES[(await params).slug];
  return { title: p?.title ?? "Página" };
}

export default async function InfoPageEs({ params }: { params: Promise<{ slug: string }> }) {
  return InfoPageFor((await params).slug, "es");
}
