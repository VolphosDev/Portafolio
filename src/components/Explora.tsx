"use client"; // cambia de pantalla con los botones

import Image from "next/image";
import { useState } from "react";
import { traductor, type Idioma } from "@/data/ingles";
import dominio from "@/imagenes/semantika-dominio.webp";
import explica from "@/imagenes/semantika-explica.webp";
import mapa from "@/imagenes/semantika-mapa.webp";
import opciones from "@/imagenes/semantika-opciones.webp";
import pista from "@/imagenes/semantika-pista.webp";
import tienda from "@/imagenes/semantika-tienda.webp";

const PANTALLAS = [
  { nombre: "Mapa conceptual", imagen: mapa, texto: "La IA lo arma con el material del docente, que puede corregirlo en una pizarra. El alumno lo recorre en una clase corta con Aria.", alt: "Mapa conceptual del adverbio y, debajo, Aria explicando el tema" },
  { nombre: "Opción múltiple", imagen: opciones, texto: "Las preguntas salen del banco que aprobó el docente.", alt: "Pregunta con cuatro alternativas junto a Aria" },
  { nombre: "Pedir una pista", imagen: pista, texto: "La pista cuesta monedas y orienta sin decir la respuesta.", alt: "Pregunta de verdadero o falso con una pista debajo" },
  { nombre: "Si se equivoca", imagen: explica, texto: "Ve cuál era la respuesta correcta y por qué.", alt: "Respuesta incorrecta con la explicación de Aria" },
  { nombre: "Mapa de conocimiento", imagen: dominio, texto: "Un mapa de calor muestra qué temas domina el alumno y cuáles le conviene repasar.", alt: "Mapa de calor con cuatro temas de comunicación" },
  { nombre: "Tienda de Aria", imagen: tienda, texto: "Con las monedas que gana practicando, el alumno viste a Aria. Las compras no cambian la nota.", alt: "Tienda con versiones de Aria y accesorios" },
];

export function Explora({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const [elegida, setElegida] = useState(0);
  const p = PANTALLAS[elegida];
  return (
    <figure className="pixel mt-8 grid items-center gap-x-10 gap-y-6 bg-noche p-5 sm:p-8 lg:grid-cols-[17rem_1fr]">
      <div>
        <div role="group" aria-label={t("Pantallas de Semantika")} className="flex flex-wrap gap-2 lg:flex-col">
          {PANTALLAS.map((x, i) => (
            <button key={x.nombre} type="button" aria-pressed={i === elegida} onClick={() => setElegida(i)} className="opcion text-left">{t(x.nombre)}</button>
          ))}
        </div>
        <figcaption aria-live="polite" className="mt-6 min-h-20 text-lg leading-snug lg:min-h-40">{t(p.texto)}</figcaption>
      </div>
      <Image src={p.imagen} alt={t(p.alt)} sizes="(min-width: 1152px) 710px, 100vw" className="pixel aspect-[1110/753] w-full object-cover" />
    </figure>
  );
}
