import type { ReactNode } from "react";
import { LangLayout, langMetadata } from "@/components/lang/LangLayout";

export const metadata = langMetadata("en");
export default function Layout({ children }: { children: ReactNode }) { return <LangLayout lang="en">{children}</LangLayout>; }
