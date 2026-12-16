import type { Metadata } from "next";
import { MerciPage, type MerciParams } from "@/components/MerciPage";

export const metadata: Metadata = { title: "Gracias por tu pedido", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function MerciEs({ searchParams }: { searchParams: MerciParams }) {
  return MerciPage(searchParams, "es");
}
