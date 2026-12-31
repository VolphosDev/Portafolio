"use client"; // responde a los clics

import { useEffect, useState } from "react";
import { traductor, type Idioma } from "@/data/ingles";

// Demostración del bloqueo de departamentos: dos vendedores comparten el mismo plano.
const DURA = 12; // segundos que dura un bloqueo
const PISO = [
  { id: "301", lugar: "col-span-3 row-span-2" },
  { id: "302", lugar: "col-span-2" },
  { id: "303", lugar: "col-span-2" },
  { id: "304", lugar: "col-span-2 row-span-2" },
  { id: "305", lugar: "col-span-3" },
  { id: "306", lugar: "col-span-3" },
];
const VENDEDORES = ["A", "B"] as const;
type Vendedor = (typeof VENDEDORES)[number];

export function Plano({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const [yo, setYo] = useState<Vendedor>("A");
  const [bloqueos, setBloqueos] = useState<Record<string, Vendedor>>({});
  const [aviso, setAviso] = useState<[texto: string, ...datos: string[]]>(["Elige un departamento libre."]);

  function liberar(id: string) {
    setBloqueos((b) => Object.fromEntries(Object.entries(b).filter(([otro]) => otro !== id)));
  }

  function tocar(id: string) {
    const quien = bloqueos[id];
    if (!quien) {
      setBloqueos({ ...bloqueos, [id]: yo });
      setAviso(["El {} quedó bloqueado para ti. Ahora cambia de vendedor e intenta tomarlo.", id]);
    } else if (quien === yo) {
      liberar(id);
      setAviso(["Soltaste el {}. Vuelve a estar libre.", id]);
    } else setAviso(["No puedes tomar el {}: lo está atendiendo el vendedor {}.", id, quien]);
  }

  return (
    <figure className="pixel bg-hoja text-tinta p-5 sm:p-8">
      <div role="group" aria-label={t("Vendedor")} className="flex flex-wrap items-center gap-2">
        <span className="w-full text-sm text-suave">{t("Estás usando la pantalla de:")}</span>
        {VENDEDORES.map((v) => (
          <button key={v} type="button" aria-pressed={yo === v} onClick={() => setYo(v)} className={`boton cursor-pointer  select-none ${yo === v ? "boton-lleno" : ""}`}>
            {t("Vendedor {}", v)}
          </button>
        ))}
      </div>

      <div className="mt-5 grid auto-rows-[4.5rem] grid-cols-5 gap-1 bg-tinta p-1">
        {PISO.map(({ id, lugar }) => (
          <Departamento key={id} t={t} id={id} lugar={lugar} quien={bloqueos[id]} yo={yo} alTocar={tocar} alVencer={liberar} />
        ))}
      </div>

      <p role="status" className="my-4 min-h-12 font-medium">{t(...aviso)}</p>
      <figcaption className="text-sm text-suave">
        {t("Superdemo de reservas de {} segundos.", DURA)}
      </figcaption>
    </figure>
  );
}

type Props = {
  t: ReturnType<typeof traductor>;
  id: string;
  lugar: string;
  quien?: Vendedor;
  yo: Vendedor;
  alTocar: (id: string) => void;
  alVencer: (id: string) => void;
};

function Departamento({ t, id, lugar, quien, yo, alTocar, alVencer }: Props) {
  // Cuando alguien lo toma, empieza a correr el tiempo.
  useEffect(() => {
    if (!quien) return;
    const reloj = setTimeout(() => alVencer(id), DURA * 1000);
    return () => clearTimeout(reloj);
    // alVencer cambia en cada dibujo, pero siempre hace lo mismo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, quien]);

  const estado = !quien ? t("Libre") : quien === yo ? t("Lo tienes tú") : t("Vendedor {}", quien);
  const color = !quien ? "bg-hoja hover:bg-linea" : quien === yo ? "bg-brasa" : "bg-[#d9bd8c] text-suave";
  return (
    <button type="button" onClick={() => alTocar(id)} className={`relative flex cursor-pointer flex-col items-start justify-start overflow-hidden p-2 text-left select-none transition-colors focus-visible:z-10 sm:p-3 ${lugar} ${color}`}>
      <strong className="block leading-tight font-semibold tabular-nums">{id}</strong>
      <span className="text-sm leading-tight">{estado}</span>
      {quien && <span aria-hidden="true" className="tiempo absolute inset-x-0 bottom-0 h-1 bg-tinta" style={{ "--dura": `${DURA}s` } as React.CSSProperties} />}
    </button>
  );
}
