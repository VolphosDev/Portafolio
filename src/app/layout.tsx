import type { Metadata } from "next";
import { Commissioner, Handjet } from "next/font/google";
import "./globals.css";

const texto = Commissioner({ variable: "--font-texto", subsets: ["latin"] });
// Letra hecha de puntos, como los de un sensor. Sus ejes cambian la forma de cada punto.
const sensor = Handjet({ variable: "--font-sensor", subsets: ["latin"], axes: ["ELGR", "ELSH"] });

export const metadata: Metadata = {
  title: "Charlie Morales Benites, desarrollo full stack",
  description: "Aplicaciones web completas con React, Next.js y Spring Boot, e integración de inteligencia artificial.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${texto.variable} ${sensor.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
