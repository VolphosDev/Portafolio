import type { Metadata } from "next";
import { Commissioner, Handjet } from "next/font/google";
import type { ReactNode } from "react";
import type { Idioma } from "@/data/ingles";
import "@/app/globals.css";

const texto = Commissioner({ variable: "--font-texto", subsets: ["latin"] });
// Letra hecha de puntos, como los de un sensor. Sus ejes cambian la forma de cada punto.
const sensor = Handjet({ variable: "--font-sensor", subsets: ["latin"], axes: ["ELGR", "ELSH"] });

// Lo que comparten las dos versiones de la página, en español y en inglés.
export const sitio: Metadata = {
  metadataBase: new URL("https://portafolio-cmb.vercel.app"),
  alternates: { languages: { es: "/", en: "/en" } },
};

export function Marco({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    <html lang={idioma} className={`${texto.variable} ${sensor.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
