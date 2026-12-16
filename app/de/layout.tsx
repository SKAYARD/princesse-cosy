import type { ReactNode } from "react";
import { LangLayout, langMetadata } from "@/components/lang/LangLayout";

export const metadata = langMetadata("de");
export default function Layout({ children }: { children: ReactNode }) { return <LangLayout lang="de">{children}</LangLayout>; }
