import type { Metadata } from "next";
import { Marco, sitio } from "@/components/Marco";

export const metadata: Metadata = {
  ...sitio,
  title: "Charlie Morales Benites, desarrollo full stack",
  description: "Aplicaciones web completas con React, Next.js y Spring Boot, e integración de inteligencia artificial.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Marco idioma="es">{children}</Marco>;
}
