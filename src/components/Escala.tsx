"use client"; // sigue el avance de la página

import { useEffect, useState } from "react";
import { traductor, type Idioma } from "@/data/ingles";

const SECCIONES = [
  { id: "inicio", nombre: "Inicio", color: "#5a3be0" },
  { id: "semantika", nombre: "Semantika", color: "#b81c9a" },
  { id: "goat", nombre: "Goat Duelist", color: "#ec2a63" },
  { id: "inmobiliaria", nombre: "Ventas inmobiliarias", color: "#ff8a1f" },
  { id: "experiencia", nombre: "Experiencia", color: "#ffd23f" },
  { id: "contacto", nombre: "Contacto", color: "#fff6c4" },
];

// Termómetro: la página se calienta mientras bajas. Cada cuadro lleva a una sección.
export function Escala({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const [actual, setActual] = useState(0);

  useEffect(() => {
    function medir() {
      const alFinal = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const pasadas = SECCIONES.filter((s) => document.getElementById(s.id)!.getBoundingClientRect().top <= innerHeight / 2);
      setActual(alFinal ? SECCIONES.length - 1 : Math.max(0, pasadas.length - 1));
    }
    medir();
    addEventListener("scroll", medir, { passive: true });
    addEventListener("resize", medir);
    return () => {
      removeEventListener("scroll", medir);
      removeEventListener("resize", medir);
    };
  }, []);

  // En el celular no hay espacio para los cuadros: son una línea bajo la barra que solo muestra el avance.
  return (
    <nav aria-label={t("Secciones")} data-grados={actual + 1} className="escala flex shrink-0 max-sm:pointer-events-none max-sm:absolute max-sm:inset-x-0 max-sm:bottom-0">
      {SECCIONES.map((s, i) => (
        <a key={s.id} href={`#${s.id}`} aria-label={t(s.nombre)} aria-current={i === actual || undefined} className="group relative max-sm:flex-1 sm:px-1 sm:py-3">
          <span
            className="block h-1 transition-[background-color,translate] duration-200 group-hover:-translate-y-1 sm:h-5 sm:w-5"
            style={{ background: i <= actual ? s.color : "#34367a" }}
          />
          <span aria-hidden="true" className="pointer-events-none absolute top-full right-0 bg-fuego px-2.5 py-1 text-sm font-semibold whitespace-nowrap text-noche opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            {t(s.nombre)}
          </span>
        </a>
      ))}
    </nav>
  );
}
