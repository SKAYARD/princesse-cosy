import type { Metadata } from "next";
import { SuiviPage } from "@/components/SuiviPage";

export const metadata: Metadata = { title: "Suivre ma commande" };
export default function Suivi() { return <SuiviPage lang="fr" />; }
