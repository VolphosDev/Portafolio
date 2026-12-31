"use client"; // responde a los clics

import { useId, useState } from "react";
import { traductor, type Idioma } from "@/data/ingles";
import type { Nodo, Sistema } from "@/data/sistemas";

// Diagrama de componentes. Cada columna mide 184 y cada fila 132.
const ALTO = 80;
const caja = (n: Nodo) => ({ x: n.col * 184 + 8, y: n.fila * 132 + 6, w: (n.ancho ?? 1) * 184 - 16 });
const entre = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

function ruta(a: Nodo, b: Nodo) {
  const p = caja(a), q = caja(b);
  if (a.fila === b.fila) return p.x < q.x ? `M${p.x + p.w} ${p.y + 40}H${q.x}` : `M${p.x} ${p.y + 40}H${q.x + q.w}`;
  const cp = p.x + p.w / 2, cq = q.x + q.w / 2;
  const x1 = (a.ancho ?? 1) > 1 ? entre(cq, p.x + 24, p.x + p.w - 24) : cp;
  const x2 = (b.ancho ?? 1) > 1 ? entre(cp, q.x + 24, q.x + q.w - 24) : cq;
  return `M${x1} ${p.y + ALTO}V${p.y + ALTO + 26}H${x2}V${q.y}`;
}

export function Diagrama({ sistema, idioma }: { sistema: Sistema; idioma: Idioma }) {
  const t = traductor(idioma);
  const [elegido, setElegido] = useState(0);
  const id = useId();
  const flujo = sistema.flujos[elegido];
  const nodo = (clave: string) => sistema.nodos.find((n) => n.id === clave)!;
  const encendidos = new Set(flujo.enlaces.flatMap((e) => e.split("-")));
  const filas = Math.max(...sistema.nodos.map((n) => n.fila)) + 1;

  return (
    <figure className="pixel bg-noche p-5 text-white sm:p-8">
      <figcaption id={id} className="text-lg">{t(sistema.pregunta)}</figcaption>
      <div role="group" aria-labelledby={id} className="mt-4 flex flex-wrap gap-2">
        {sistema.flujos.map((f, i) => (
          <button key={f.nombre} type="button" aria-pressed={i === elegido} onClick={() => setElegido(i)} className="opcion">{t(f.nombre)}</button>
        ))}
      </div>

      <svg viewBox={`0 0 920 ${filas * 132 - 40}`} role="img" aria-label={t("Diagrama de componentes de {}", sistema.nombre)} className="diagrama mt-8 hidden w-full lg:block">
        {[...sistema.enlaces].sort((a, b) => Number(flujo.enlaces.includes(a)) - Number(flujo.enlaces.includes(b))).map((e) => {
          const [a, b] = e.split("-").map(nodo);
          return <path key={e} d={ruta(a, b)} data-activo={flujo.enlaces.includes(e) || undefined} />;
        })}
        {sistema.nodos.map((n) => {
          const { x, y, w } = caja(n);
          const baja = n.tipo === "datos" ? 4 : 0; // deja libre la tapa del cilindro
          return (
            <g key={n.id} data-tipo={n.tipo} data-activo={encendidos.has(n.id) || undefined}>
              {n.tipo === "datos" ? (
                <>
                  <path className="cuerpo" d={`M${x} ${y + 9}a${w / 2} 9 0 0 1 ${w} 0V${y + ALTO - 9}a${w / 2} 9 0 0 1 ${-w} 0Z`} />
                  <path className="borde" d={`M${x} ${y + 9}a${w / 2} 9 0 0 0 ${w} 0`} />
                </>
              ) : (
                <>
                  <rect className="cuerpo" x={x} y={y} width={w} height={ALTO} />
                  {/* Símbolo UML de componente */}
                  <path className="borde" d={`M${x + w - 22} ${y + 8}h14v16h-14zM${x + w - 26} ${y + 11}h8v3h-8zM${x + w - 26} ${y + 18}h8v3h-8z`} />
                </>
              )}
              <text x={x + 12} y={y + 24 + baja} className="tipo">«{t(n.tipo)}»</text>
              <text x={x + 12} y={y + 46 + baja} className="nombre">{t(n.nombre)}</text>
              <text x={x + 12} y={y + 65 + baja} className="detalle">{t(n.detalle)}</text>
            </g>
          );
        })}
      </svg>

      <ol aria-live="polite" className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {flujo.pasos.map((p, i) => (
          <li key={p.texto} className="flex gap-3">
            <span aria-hidden="true" className="paso" data-tipo={nodo(p.en).tipo}>{i + 1}</span>
            <p><strong className="block font-semibold">{t(nodo(p.en).nombre)}</strong><span className="text-niebla">{t(p.texto)}</span></p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
