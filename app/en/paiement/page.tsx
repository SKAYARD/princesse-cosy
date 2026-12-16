import type { Metadata } from "next";
import { PaiementPage } from "@/components/lang/PaiementPage";
import { t } from "@/lib/i18n";

export const metadata: Metadata = { title: t("en").paymentSec, robots: { index: false } };
export default function Page() { return <PaiementPage lang="en" />; }
