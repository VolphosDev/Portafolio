import type { Metadata } from "next";
import { Marco, sitio } from "@/components/Marco";
import { TITULOS } from "@/data/ingles";

export const metadata: Metadata = {
  ...sitio,
  title: TITULOS.en,
  description: "Complete web applications with React, Next.js and Spring Boot, plus artificial intelligence integration.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Marco idioma="en">{children}</Marco>;
}
