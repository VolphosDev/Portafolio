import type { Metadata } from "next";
import { Marco, sitio } from "@/components/Marco";
import { TITULOS } from "@/data/ingles";

export const metadata: Metadata = {
  ...sitio,
  title: TITULOS.es,
  description: "Aplicaciones web completas con React, Next.js y Spring Boot, e integración de inteligencia artificial.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Marco idioma="es">{children}</Marco>;
}
