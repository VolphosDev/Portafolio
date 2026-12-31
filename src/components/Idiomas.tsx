"use client"; // al cambiar de idioma, recuerda la elección y sigue en la misma sección

import type { MouseEvent } from "react";
import type { Idioma } from "@/data/ingles";

const OPCIONES = [
  { idioma: "es", ruta: "/", nombre: "Español" },
  { idioma: "en", ruta: "/en", nombre: "English" },
] as const;

function elegir(e: MouseEvent<HTMLAnchorElement>) {
  const vistas = [...document.querySelectorAll("section[id], footer[id]")].filter((s) => s.getBoundingClientRect().top <= innerHeight / 2);
  e.currentTarget.hash = vistas.at(-1)?.id ?? "";
  document.cookie = `idioma=${e.currentTarget.lang}; path=/; max-age=31536000; samesite=lax`; // un año; la lee src/proxy.ts
}

// Interruptor de 8 bits: la ficha amarilla marca el idioma actual.
export function Idiomas({ idioma }: { idioma: Idioma }) {
  return (
    <nav aria-label="Idioma / Language" className="interruptor" data-idioma={idioma}>
      {OPCIONES.map((o) => (
        <a key={o.idioma} href={o.ruta} hrefLang={o.idioma} lang={o.idioma} aria-label={o.nombre} aria-current={o.idioma === idioma ? "true" : undefined} onClick={elegir}>
          {o.idioma.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
