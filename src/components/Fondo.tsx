"use client"; // dibuja en un canvas y sigue el puntero

import { useEffect, useRef } from "react";

const CELDA = 7; // píxeles de pantalla por punto del sensor
const paleta = (...tonos: string[]) => tonos.map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)));

// La portada va de frío a caliente.
const COLORES = paleta("0a0b2e", "11114f", "1d1887", "3a1fb5", "7a1fbd", "b81c9a", "ec2a63", "ff5a36", "ff9a1f", "ffd23f", "fff6c4");
// Cada sección: mancha oscura, color base, mancha clara y dos pasos del rastro del puntero.
const SECCIONES = {
  frio: paleta("15125f", "1d1887", "2a21a6", "4a20b4", "7a1fbd"),
  tibio: paleta("870f55", "a3155f", "b51c62", "c62560", "c93a1c"),
  calor: paleta("ff7a14", "ff8a1f", "ff9b38", "ffb53a", "ffd23f"),
  fuego: paleta("ffc21f", "ffd23f", "ffdd6b", "ffe99a", "fff6c4"),
  blanco: paleta("ffeda3", "fff6c4", "fffbe3", "ffe27a", "ffd23f"),
};
const BASE = { frio: "bg-frio", tibio: "bg-tibio", calor: "bg-calor", fuego: "bg-fuego", blanco: "bg-blanco" };

// La computadora mide 34 x 38 cuadros. Cada número es su calor, de 0 a 1.
const LARGO = 34, ALTURA = 38;
const PIEZAS: [x: number, y: number, ancho: number, alto: number, calor: number][] = [
  [3, 0, 28, 1, 0.5], [2, 1, 30, 1, 0.5], [1, 2, 32, 22, 0.5], [2, 24, 30, 1, 0.42], [3, 25, 28, 1, 0.42], // monitor
  [3, 1, 28, 1, 0.7], [2, 2, 1, 21, 0.62], [31, 3, 1, 21, 0.4], // luz y sombra
  [5, 4, 24, 1, 0.2], [4, 5, 26, 15, 0.2], [5, 20, 24, 1, 0.2], // pantalla
  [25, 22, 2, 1, 0.9], [28, 22, 2, 1, 1], [4, 22, 9, 1, 0.38], // luces y ranura
  [8, 14, 3, 1, 0.55], [23, 14, 3, 1, 0.55], // mejillas
  [13, 15, 1, 1, 0.85], [14, 16, 6, 1, 0.85], [20, 15, 1, 1, 0.85], // sonrisa
  [13, 26, 8, 2, 0.34], [10, 28, 14, 1, 0.45], // base
  [2, 31, 30, 1, 0.62], [1, 32, 32, 5, 0.5], [1, 37, 32, 1, 0.36], // teclado
  ...Array.from({ length: 13 }, (_, i): [number, number, number, number, number] => [3 + i * 2 + (i > 6 ? 1 : 0), 33, 1, 1, i % 4 === 1 ? 1 : 0.78]),
  ...Array.from({ length: 13 }, (_, i): [number, number, number, number, number] => [4 + i * 2, 35, 1, 1, i % 5 === 2 ? 1 : 0.78]),
];

// Con "hueco" dibuja la computadora ahí. Con "tono" pinta el fondo de una sección.
export function Fondo({ hueco, tono }: { hueco?: string; tono?: keyof typeof SECCIONES }) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current!;
    const zona = canvas.parentElement!;
    const c = canvas.getContext("2d")!;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colores = tono && SECCIONES[tono];
    let ancho = 0, alto = 0, arriba = 0, imagen: ImageData | undefined, base: Float32Array, calor: Float32Array;
    let cuadro = 0, antes = 0, visible = true, ojosAntes = "";
    let rastro: [number, number] | undefined; // filas que siguen calientes
    let cara = { x: 0, y: 0, escala: 1 }, mirada = { x: 0, y: 0 }; // en puntos del sensor y en cuadros

    function medir() {
      const z = canvas.getBoundingClientRect();
      arriba = Math.round((z.top + scrollY) / CELDA); // así las manchas siguen de una sección a otra
      ancho = canvas.width = Math.ceil(z.width / CELDA);
      alto = canvas.height = Math.ceil(z.height / CELDA);
      imagen = c.createImageData(ancho, alto);
      calor = new Float32Array(ancho * alto);
      base = new Float32Array(ancho * alto);
      if (hueco) ponerComputadora(z, document.getElementById(hueco)!.getBoundingClientRect());
      if (hueco) pintarOjos(false);
      rastro = undefined;
      dibujar(0, alto);
    }

    function ponerComputadora(z: DOMRect, h: DOMRect) {
      const escala = Math.max(1, Math.floor(Math.min(h.width / LARGO, h.height / ALTURA) / CELDA));
      cara = {
        escala,
        x: Math.round((h.left - z.left + h.width / 2) / CELDA - (LARGO * escala) / 2),
        y: Math.round((h.top - z.top + h.height / 2) / CELDA - (ALTURA * escala) / 2),
      };
      for (const [x, y, w, a, v] of PIEZAS) pintar(base, x, y, w, a, v);
    }

    function pintar(donde: Float32Array, x: number, y: number, w: number, a: number, v: number) {
      const { escala } = cara;
      for (let f = cara.y + y * escala; f < cara.y + (y + a) * escala; f++) {
        for (let k = cara.x + x * escala; k < cara.x + (x + w) * escala; k++) {
          if (k >= 0 && k < ancho && f >= 0 && f < alto) donde[f * ancho + k] = v;
        }
      }
    }

    // Los ojos se borran y se vuelven a pintar mirando al puntero.
    function pintarOjos(cerrados: boolean) {
      pintar(base, 7, 6, 20, 8, 0.2);
      for (const x of [10, 21]) pintar(base, x + mirada.x, (cerrados ? 11 : 8) + mirada.y, 3, cerrados ? 1 : 5, 1);
    }

    // Las manchas no se mueven: animarlas hacía titilar los bordes. Solo cambian el rastro del puntero y los ojos.
    function dibujar(desde: number, hasta: number) {
      const d = imagen!.data;
      let tibio = false;
      for (let y = desde, i = desde * ancho; y < hasta; y++) {
        const fila = y + arriba;
        for (let x = 0; x < ancho; x++, i++) {
          const onda = Math.sin(x * 0.07) + Math.sin(fila * 0.09) + Math.sin((x + fila) * 0.05);
          let color: number[];
          if (colores) {
            color = colores[calor[i] > 0.5 ? 4 : calor[i] > 0.2 ? 3 : onda < -1 ? 0 : onda > 1 ? 2 : 1];
          } else {
            // El rastro del puntero no pasa de violeta fuera de la computadora, para que el texto se lea.
            const v = Math.min(1, base[i] ? base[i] + calor[i] * 0.35 : Math.min(0.36, 0.09 + onda * 0.035 + calor[i] * 0.4));
            color = COLORES[Math.max(0, Math.round(v * (COLORES.length - 1)))];
          }
          d[i * 4] = color[0];
          d[i * 4 + 1] = color[1];
          d[i * 4 + 2] = color[2];
          d[i * 4 + 3] = 255;
          calor[i] = calor[i] > 0.01 ? calor[i] * 0.95 : 0;
          tibio ||= calor[i] > 0;
        }
      }
      c.putImageData(imagen!, 0, 0, 0, desde, ancho, hasta - desde);
      return tibio;
    }

    function paso(ahora: number) {
      cuadro = requestAnimationFrame(paso);
      if (!imagen || !visible || ahora - antes < 45) return; // unos 20 cuadros por segundo bastan
      antes = ahora;
      if (hueco) {
        const ojos = `${mirada.x} ${mirada.y} ${ahora % 4000 > 3850}`; // parpadea cada cuatro segundos
        if (ojos !== ojosAntes) {
          ojosAntes = ojos;
          pintarOjos(ojos.endsWith("true"));
          dibujar(Math.max(0, cara.y + 6 * cara.escala), Math.min(alto, cara.y + 14 * cara.escala));
        }
      }
      // Solo se repintan las filas por las que pasó el puntero, hasta que se enfrían.
      if (rastro && !dibujar(rastro[0], Math.min(alto, rastro[1]))) rastro = undefined;
    }

    function calentar(e: PointerEvent) {
      if (!imagen) return;
      const z = canvas.getBoundingClientRect();
      const px = (e.clientX - z.left) / CELDA, py = (e.clientY - z.top) / CELDA, r = 9;
      const lado = (v: number, tope: number) => Math.max(-tope, Math.min(tope, Math.round(v / 14)));
      mirada = { x: lado(px - cara.x - 17 * cara.escala, 3), y: lado(py - cara.y - 11 * cara.escala, 1) };
      const desde = Math.max(0, Math.floor(py - r)), hasta = Math.min(alto, Math.ceil(py + r));
      if (desde >= hasta) return;
      rastro = rastro ? [Math.min(rastro[0], desde), Math.max(rastro[1], hasta)] : [desde, hasta];
      for (let y = desde; y < hasta; y++) {
        for (let x = Math.max(0, Math.floor(px - r)); x < Math.min(ancho, px + r); x++) {
          calor[y * ancho + x] = Math.max(calor[y * ancho + x], 1 - Math.hypot(x - px, y - py) / r);
        }
      }
    }

    const tamano = new ResizeObserver(medir);
    tamano.observe(zona);
    const vista = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    vista.observe(canvas);
    if (!quieto) {
      cuadro = requestAnimationFrame(paso);
      zona.addEventListener("pointermove", calentar);
    }
    return () => {
      cancelAnimationFrame(cuadro);
      tamano.disconnect();
      vista.disconnect();
      zona.removeEventListener("pointermove", calentar);
    };
  }, [hueco, tono]);

  return (
    <canvas
      ref={lienzo}
      aria-hidden="true"
      className={`absolute inset-x-0 bottom-0 -z-10 w-full [image-rendering:pixelated] ${tono ? `borde-puntos ${BASE[tono]}` : "h-full"}`}
    />
  );
}
