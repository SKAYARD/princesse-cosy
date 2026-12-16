import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { t } from "@/lib/i18n";

export const metadata: Metadata = { title: t("en").contactTitle };
export default function Page() { return <ContactPage lang="en" />; }
