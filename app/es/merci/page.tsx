import type { Metadata } from "next";
import { MerciPage, type MerciParams } from "@/components/MerciPage";
import { t } from "@/lib/i18n";

export const metadata: Metadata = { title: t("es").thanksTitle, robots: { index: false } };
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }: { searchParams: MerciParams }) { return MerciPage(searchParams, "es"); }
