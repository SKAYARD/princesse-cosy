import type { Metadata } from "next";
import { MerciPage, type MerciParams } from "@/components/MerciPage";

export const metadata: Metadata = { title: "Merci pour votre commande", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Merci({ searchParams }: { searchParams: MerciParams }) {
  return MerciPage(searchParams, "fr");
}
