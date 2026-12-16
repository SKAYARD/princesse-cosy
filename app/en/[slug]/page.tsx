import type { Metadata } from "next";
import { getPages } from "@/lib/pages";
import { InfoPageFor } from "@/components/InfoPage";

const P = getPages("en");
export function generateStaticParams() { return Object.keys(P).map((slug) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { return { title: P[(await params).slug]?.title ?? "Page" }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return InfoPageFor((await params).slug, "en"); }
