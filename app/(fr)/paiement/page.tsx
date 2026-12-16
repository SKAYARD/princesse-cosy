import type { Metadata } from "next";
import { PaiementPage } from "@/components/lang/PaiementPage";

export const metadata: Metadata = { title: "Paiement", robots: { index: false } };
export default function Page() { return <PaiementPage lang="fr" />; }
