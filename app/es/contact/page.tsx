import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = { title: "Contacto" };
export default function ContactEs() { return <ContactPage lang="es" />; }
