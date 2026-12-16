import type { ReactNode } from "react";
import { LangLayout, langMetadata } from "@/components/lang/LangLayout";

export const metadata = langMetadata("it");
export default function Layout({ children }: { children: ReactNode }) { return <LangLayout lang="it">{children}</LangLayout>; }
