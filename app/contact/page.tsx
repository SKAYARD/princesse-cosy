import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <PageShell title="Contact" subtitle="Une vraie personne vous répond sous un jour ouvré.">
      <div className="card"><ContactForm /></div>
    </PageShell>
  );
}
