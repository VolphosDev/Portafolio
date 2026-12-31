"use client"; // responde a los clics

import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { TITULOS, type Idioma } from "@/data/ingles";

const OPCIONES = [
  { idioma: "es", ruta: "/", nombre: "Español" },
  { idioma: "en", ruta: "/en", nombre: "English" },
] as const;

function cambiar(e: MouseEvent, actual: Idioma, { idioma: nuevo, ruta }: (typeof OPCIONES)[number], alElegir: (idioma: Idioma) => void) {
  document.cookie = `idioma=${nuevo}; path=/; max-age=31536000; samesite=lax`; // un año; la lee src/proxy.ts
  if (e.ctrlKey || e.metaKey || e.shiftKey) return; // abrir en otra pestaña
  e.preventDefault();
  if (nuevo === actual) return;

  // Los textos cambian de largo: lo que se está leyendo se queda en el mismo lugar de la pantalla.
  const visto = [...document.querySelectorAll("h1, h2, h3, h4, figure")].findLast((x) => x.getBoundingClientRect().top <= innerHeight / 2);
  const antes = visto?.getBoundingClientRect().top ?? 0;
  flushSync(() => alElegir(nuevo));
  if (visto && scrollY > 0) scrollBy({ top: visto.getBoundingClientRect().top - antes, behavior: "instant" });

  document.documentElement.lang = nuevo;
  document.title = TITULOS[nuevo];
  history.replaceState(null, "", ruta + location.hash);
}

// Interruptor de 8 bits: la ficha amarilla marca el idioma actual.
export function Idiomas({ idioma, alElegir }: { idioma: Idioma; alElegir: (idioma: Idioma) => void }) {
  return (
    <nav aria-label="Idioma / Language" className="interruptor" data-idioma={idioma}>
      {OPCIONES.map((o) => (
        <a key={o.idioma} href={o.ruta} hrefLang={o.idioma} lang={o.idioma} aria-label={o.nombre} aria-current={o.idioma === idioma ? "true" : undefined} onClick={(e) => cambiar(e, idioma, o, alElegir)}>
          {o.idioma.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
