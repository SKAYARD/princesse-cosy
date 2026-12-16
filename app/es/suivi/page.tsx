import type { Metadata } from "next";
import { SuiviPage } from "@/components/SuiviPage";
import { t } from "@/lib/i18n";

export const metadata: Metadata = { title: t("es").suiviTitle };
export default function Page() { return <SuiviPage lang="es" />; }
