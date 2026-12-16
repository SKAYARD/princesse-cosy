import type { Metadata } from "next";
import { SuiviPage } from "@/components/SuiviPage";
import { t } from "@/lib/i18n";

export const metadata: Metadata = { title: t("it").suiviTitle };
export default function Page() { return <SuiviPage lang="it" />; }
