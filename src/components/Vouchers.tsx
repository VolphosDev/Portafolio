"use client"; // avanza sola y responde a los clics

import { useEffect, useRef, useState } from "react";
import { traductor, type Idioma } from "@/data/ingles";

// Demostración de la detección de vouchers repetidos. Los comprobantes son inventados y aquí no se llama a ninguna IA.
const VOUCHERS = [
  { id: "captura", nombre: "Captura de pantalla", venta: "301", operacion: "00412873", monto: "S/ 500.00", fecha: "18 dic. 2026", hoja: "" },
  { id: "foto", nombre: "Foto del mismo pago", venta: "305", operacion: "412873", monto: "S/ 500.00", fecha: "18 dic. 2026", hoja: "-rotate-[9deg] scale-90 brightness-90 sepia-[.35]" },
  { id: "otro", nombre: "Captura de otro pago", venta: "302", operacion: "00738210", monto: "S/ 800.00", fecha: "19 dic. 2026", hoja: "" },
  { id: "borrosa", nombre: "Foto borrosa", venta: "306", operacion: null, monto: "S/ 500.00", fecha: "19 dic. 2026", hoja: "rotate-6 blur-[3px]" },
];
type Voucher = (typeof VOUCHERS)[number];

// Los ceros de los extremos no cuentan: cada banco los imprime a su manera.
const clave = (n: string | null) => n?.replace(/^0+|0+$/g, "");

export function Vouchers({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const [subidos, setSubidos] = useState<string[]>([]);
  const [actual, setActual] = useState<Voucher>();
  const [leyendo, setLeyendo] = useState(false);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const cuadro = useRef<HTMLElement>(null);

  // Solo avanza cuando se ve en pantalla, y empieza en pausa si la persona pidió menos movimiento.
  useEffect(() => {
    const ojo = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    }, { threshold: 0.3 });
    ojo.observe(cuadro.current!);
    return () => ojo.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible) return;
    const reloj = setTimeout(() => {
      const i = actual ? (VOUCHERS.indexOf(actual) + 1) % VOUCHERS.length : 0;
      if (i === 0) setSubidos([]); // cada vuelta empieza de cero
      subir(VOUCHERS[i]);
    }, actual ? 4500 : 700);
    return () => clearTimeout(reloj);
  }, [auto, visible, actual]);

  useEffect(() => {
    if (!leyendo) return;
    const reloj = setTimeout(() => setLeyendo(false), 900);
    return () => clearTimeout(reloj);
  }, [leyendo, actual]);

  function subir(v: Voucher) {
    setActual(v);
    setLeyendo(true);
    setSubidos((s) => (s.includes(v.id) ? s : [...s, v.id]));
  }

  const repetido = actual?.operacion && VOUCHERS.find((v) => v.id !== actual.id && subidos.includes(v.id) && clave(v.operacion) === clave(actual.operacion));
  const estado = !actual
    ? { titulo: t("Aún no hay vouchers"), texto: t("Elige uno para empezar."), color: "bg-linea" }
    : leyendo
      ? { titulo: t("Leyendo la imagen"), texto: t("Buscando el número de operación."), color: "bg-linea" }
      : !actual.operacion
        ? { titulo: t("Por revisar"), texto: t("El número no se distingue. En vez de adivinarlo, el sistema se lo deja al administrador."), color: "bg-fuego" }
        : repetido
          ? { titulo: t("Voucher repetido"), texto: t("Es el mismo pago de la venta del {}. El administrador decide qué hacer.", repetido.venta), color: "bg-rojo text-white" }
          : { titulo: t("Voucher nuevo"), texto: t("Ninguna otra venta usa este número. Queda en la venta del {}.", actual.venta), color: "bg-hielo" };
  const dato = (v?: string | null) => (!actual ? "" : leyendo ? "..." : (v ?? t("No se lee")));

  return (
    <figure ref={cuadro} className="pixel bg-hoja p-5 text-tinta sm:p-8">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[1.35fr_1fr]">
        <div role="group" aria-label={t("Vouchers de ejemplo")} className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
          {VOUCHERS.map((v) => (
            <button key={v.id} type="button" onClick={() => { setAuto(false); subir(v); }} aria-pressed={actual?.id === v.id} className="flex flex-col bg-linea text-left transition-transform duration-200 select-none aria-pressed:-translate-y-2 aria-pressed:bg-tinta aria-pressed:text-white motion-reduce:transition-none">
              <span aria-hidden="true" className="relative grid h-52 w-full place-items-center overflow-hidden bg-[#5b4a63] p-3">
                <span className={`block w-full max-w-36 bg-white p-2.5 text-[0.7rem] leading-snug text-tinta ${v.hoja}`}>
                  <b className="block text-sm">{t("Pago")}</b>
                  <b className="mt-2 block text-base leading-none whitespace-nowrap">{v.monto}</b>
                  <span className="mt-3 block">{t(v.fecha)}</span>
                  <span className="mt-3 block border-t border-dashed border-tinta pt-2">{t("Operación")}</span>
                  <b className="block tabular-nums">{v.operacion ?? "00591346"}</b>
                </span>
                {leyendo && actual?.id === v.id && <span className="lector" />}
              </span>
              <span className="flex min-h-16 items-center p-3 leading-tight font-semibold">{t(v.nombre)}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-lg">
            <dt>{t("Operación")}</dt><dd className="font-bold tabular-nums">{dato(actual?.operacion)}</dd>
            <dt>{t("Monto")}</dt><dd className="font-bold tabular-nums">{dato(actual?.operacion && actual.monto)}</dd>
            <dt>{t("Fecha")}</dt><dd className="font-bold">{dato(actual?.operacion && t(actual.fecha))}</dd>
          </dl>
          <div aria-live={auto ? "off" : "polite"} className={`mt-5 min-h-40 p-4 ${estado.color}`}>
            <p className="text-xl font-bold">{estado.titulo}</p>
            <p className="mt-1 leading-snug">{estado.texto}</p>
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={() => setAuto(!auto)} className="boton select-none">{auto ? t("Pausar") : t("Continuar")}</button>
        <figcaption className="flex-1 basis-60 text-sm text-suave">{t("Demostración con vouchers inventados. En el sistema real, las imágenes las lee Claude Haiku.")}</figcaption>
      </div>
    </figure>
  );
}
