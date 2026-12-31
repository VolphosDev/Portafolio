import type { CSSProperties } from "react";
import Image from "next/image";
import { traductor, type Idioma } from "@/data/ingles";
import { agentes } from "@/data/sistemas";
import corregir from "@/imagenes/semantika-corregir.webp";

// Robots de 12 x 12. "#" cuerpo, "o" cara, "x" ojos y boca, "+" su herramienta.
const CUERPO = ["............", "............", "..########..", "..#oooooo#..", "..#oxooxo#..", "..#oooooo#..", "..########..", "...######...", ".##########.", ".#.######.#.", "...##..##...", "...##..##..."];
const DETALLES: [x: number, y: number, ancho: number, alto: number][][] = [
  [[5, 0, 2, 2]], // Selector: antena
  [[3, 0, 1, 2], [8, 0, 1, 2]], // Generador: dos antenas
  [[2, 1, 8, 1], [4, 0, 4, 1]], // Verificador: casco
  [[11, 3, 1, 6]], // Redactor: lápiz
  [[4, 8, 4, 1], [4, 9, 4, 1]], // Corrector: delantal
  [[3, 3, 3, 1], [6, 3, 3, 1], [3, 5, 3, 1], [6, 5, 3, 1]], // Lector: lentes
  [[2, 4, 8, 1]], // Resolvedor: ojos vendados
  [[0, 5, 1, 4], [0, 5, 2, 1]], // Reparador: llave
  [[2, 1, 8, 1], [0, 1, 2, 1], [10, 1, 2, 1], [5, 0, 2, 1]], // Revisor: birrete
];
const COLORES = ["#46dcff", "#f0509a", "#ffd23f", "#ff8a4c", "#46dcff", "#f0509a", "#ffd23f", "#ff8a4c", "#fff6c4"];

function Robot({ i }: { i: number }) {
  const cuadros = (letra: string) => CUERPO.flatMap((fila, y) => [...fila].map((c, x) => (c === letra ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" shapeRendering="crispEdges" className="robot size-16 flex-none sm:size-20" style={{ "--turno": i } as CSSProperties}>
      <path fill={COLORES[i]} d={cuadros("#")} />
      <path fill="#1d1887" d={cuadros("o")} />
      <path fill="white" d={cuadros("x")} />
      <path fill="white" d={DETALLES[i].map(([x, y, w, a]) => `M${x} ${y}h${w}v${a}h${-w}z`).join("")} />
    </svg>
  );
}

export function Filtro({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="mt-20">
      <h3 className="punto text-6xl sm:text-7xl">{t("Nueve agentes y un docente")}</h3>
      <p className="mt-5 max-w-2xl text-lg">
        {t("Las preguntas del banco pasan por esta cadena. Si un agente encuentra un error, la pregunta se corrige o se descarta, y se genera otra.")}
      </p>
      <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {agentes.map((a, i) => (
          <li key={a.nombre} className="flex items-start gap-4">
            <Robot i={i} />
            <div>
              <h4 className="text-lg font-bold">{i + 1}. {t(a.nombre)}</h4>
              <p className="mt-0.5 text-niebla">{t(a.hace)}</p>
            </div>
          </li>
        ))}
        <li className="pixel grid items-center gap-x-10 gap-y-6 bg-fuego p-6 text-noche sm:col-span-2 sm:p-8 md:grid-cols-2 lg:col-span-3">
          <div>
          <h4 className="text-2xl font-bold">10. {t("El docente decide")}</h4>
          <p className="mt-1 max-w-2xl text-lg">{t("Lee cada pregunta, la edita si hace falta y la aprueba. Sin su aprobación, ninguna pregunta del banco llega a los alumnos.")}</p>
          </div>
          <Image
            src={corregir}
            alt={t("Un docente edita las alternativas de una pregunta pendiente antes de aprobarla")}
            sizes="(min-width: 768px) 480px, 100vw"
            className="pixel w-full"
          />
        </li>
      </ol>
    </div>
  );
}
