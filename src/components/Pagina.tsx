"use client"; // cambia de idioma sin recargar

import Image, { type StaticImageData } from "next/image";
import { useState, type ReactNode } from "react";
import { Diagrama } from "@/components/Diagrama";
import { Explora } from "@/components/Explora";
import { Escala } from "@/components/Escala";
import { Filtro } from "@/components/Filtro";
import { Fondo } from "@/components/Fondo";
import { Idiomas } from "@/components/Idiomas";
import { Plano } from "@/components/Plano";
import { Vouchers } from "@/components/Vouchers";
import { traductor, type Idioma } from "@/data/ingles";
import { correo, cv, experiencia, github, goat, inmobiliaria, linkedin, semantika, tecnologias } from "@/data/portafolio";
import { sistemaGoat, sistemaSemantika } from "@/data/sistemas";
import webGoat from "@/imagenes/goat-web.webp";
import webInes from "@/imagenes/santa-ines-web.webp";
import aria from "@/imagenes/semantika-aria.webp";
import primaria from "@/imagenes/semantika-primaria.webp";
import quinto from "@/imagenes/semantika-quinto.webp";
import secundaria from "@/imagenes/semantika-secundaria.webp";

const ANCHO = "mx-auto w-full max-w-6xl px-5 sm:px-8";

const VISTAS = [
  { grado: "2.° de primaria", imagen: primaria, alt: "Aria en un campo con flores, invitando a jugar a descubrir el tema" },
  { grado: "1.° de secundaria", imagen: secundaria, alt: "Aria con audífonos en una ciudad al atardecer, con un reto con tiempo opcional" },
  { grado: "5.° de secundaria", imagen: quinto, alt: "Un panel más sobrio, con formas de practicar, repaso y dominio de cada tema" },
];

export function Pagina({ inicial }: { inicial: Idioma }) {
  const [idioma, setIdioma] = useState(inicial);
  const t = traductor(idioma);
  return (
    <>
      <div className="sticky top-0 z-20 bg-noche">
        <div className={`${ANCHO} flex items-center justify-between gap-2 py-1 sm:gap-4`}>
          <nav aria-label={t("Principal")} className="flex gap-x-3 font-medium max-sm:text-[0.9375rem] max-[359px]:gap-x-2 max-[359px]:text-sm sm:gap-x-7">
            <a className="py-2.5 hover:text-fuego" href="#proyectos">{t("Proyectos")}</a>
            <a className="py-2.5 hover:text-fuego" href="#experiencia">{t("Experiencia")}</a>
            <a className="py-2.5 hover:text-fuego" href="#contacto">{t("Contacto")}</a>
          </nav>
          <div className="flex items-center gap-x-3 sm:gap-x-5">
            <Escala idioma={idioma} />
            <Idiomas idioma={idioma} alElegir={setIdioma} />
          </div>
        </div>
      </div>

      <header id="inicio" className="relative isolate overflow-hidden">
        <Fondo hueco="computadora" />
        <div className={`${ANCHO} grid grid-cols-[minmax(0,1fr)] items-center gap-x-8 gap-y-4 pt-10 pb-24 lg:min-h-[calc(100svh-3.25rem)] lg:grid-cols-[1.15fr_1fr] lg:pt-4`}>
          <div>
            <h1 className="punto text-[clamp(4.75rem,11vw,9rem)]">Charlie Morales Benites</h1>
            <p className="mt-6 max-w-xl text-xl leading-snug">
              {t("Desarrollo aplicaciones web completas: la interfaz, la API y la base de datos. También les integro inteligencia artificial.")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="boton boton-lleno" href={cv} download>{t("Descargar CV")}</a>
              <a className="boton" href={`mailto:${correo}`}>{t("Escribirme")}</a>
              <a className="boton" href={github}>GitHub</a>
            </div>
          </div>
          <div id="computadora" aria-hidden="true" className="h-[24rem] sm:h-[30rem] lg:h-[40rem]" />
        </div>
      </header>

      <main id="proyectos">
        <section id="semantika" className="relative isolate pt-16 pb-32 sm:pt-20">
          <Fondo tono="frio" />
          <div className={ANCHO}>
            <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
              <div>
                <h2 className="punto text-[clamp(4.5rem,24vw,6rem)] sm:text-9xl">Semantika</h2>
                <p className="mt-6 text-xl leading-snug">{t(semantika.resumen)}</p>
                <p className="mt-5 inline-block bg-fuego px-3 py-1 font-semibold text-noche">{t("En desarrollo y mejora continua")}</p>
                <p className="mt-4 text-niebla">{t("Mi proyecto de tesis. Soy el desarrollador principal, en un equipo de dos: hago frontend y backend.")}</p>
                <p className="mt-6 flex flex-wrap gap-x-7">
                  {semantika.enlaces.map((e) => <a key={e.url} className="enlace py-2 hover:text-fuego" href={e.url}>{t(e.texto)}</a>)}
                </p>
              </div>
              <figure>
                <Image
                  src={aria}
                  alt={t("Práctica en Semantika: un alumno responde mal una pregunta abierta y Aria, una gata con lentes y birrete, le hace otra pregunta para que lo piense mejor")}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="pixel w-full"
                />
                <figcaption className="mt-3 text-sm text-niebla">{t("El alumno se equivoca y Aria, la tutora con IA, le repregunta en vez de darle la respuesta.")}</figcaption>
              </figure>
            </div>
            <div className="mt-20">
              <h3 className="punto text-6xl sm:text-7xl">{t("Una vista para cada edad")}</h3>
              <p className="mt-5 max-w-2xl text-lg">{t("El tema y el material son los mismos. La pantalla cambia según el grado del alumno.")}</p>
              <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-3">
                {VISTAS.map((v) => (
                  <figure key={v.grado}>
                    <Image src={v.imagen} alt={t(v.alt)} sizes="(min-width: 1152px) 350px, (min-width: 640px) 33vw, 100vw" className="pixel w-full" />
                    <figcaption className="mt-3 font-semibold">{t(v.grado)}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="mt-20">
              <h3 className="punto text-6xl sm:text-7xl">{t("Componentes básicos de la plataforma")}</h3>
              <Explora idioma={idioma} />
              <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
                {semantika.funciones.map((f) => (
                  <div key={f.para}>
                    <h4 className="mb-4 text-2xl font-bold">{t(f.para)}</h4>
                    <Lista puntos={f.lista.map((p) => t(p))} />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-20"><Diagrama sistema={sistemaSemantika} idioma={idioma} /></div>
            <Filtro idioma={idioma} />
            <Hecho t={t} con={semantika.tecnologias} />
          </div>
        </section>

        <section id="goat" className="relative isolate pt-16 pb-32 sm:pt-20">
          <Fondo tono="tibio" />
          <div className={ANCHO}>
            <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
              <div>
                <h2 className="punto text-[clamp(4.5rem,24vw,6rem)] sm:text-9xl">Goat Duelist</h2>
                <p className="mt-6 text-xl leading-snug">{t(goat.resumen)}</p>
                <div className="mt-6"><Lista puntos={goat.aportes.map((p) => t(p))} /></div>
              </div>
              <Web t={t} url={goat.web} imagen={webGoat} alt={t("Portada de la tienda Goat Duelist, con una promoción y las marcas que vende")} />
            </div>
            <div className="mt-14"><Diagrama sistema={sistemaGoat} idioma={idioma} /></div>
            <Hecho t={t} con={goat.tecnologias} privado />
          </div>
        </section>

        <section id="inmobiliaria" className="relative isolate pt-16 pb-32 text-noche sm:pt-20">
          <Fondo tono="calor" />
          <div className={`${ANCHO} grid items-center gap-x-14 gap-y-14 lg:grid-cols-2`}>
            <div>
              <h2 className="punto text-[clamp(3.75rem,19vw,4.5rem)] sm:text-8xl">{t("Sistema de ventas inmobiliarias")}</h2>
              <p className="mt-6 text-xl leading-snug">{t(inmobiliaria.resumen)}</p>
              <div className="mt-6"><Lista puntos={inmobiliaria.aportes.map((p) => t(p))} /></div>
            </div>
            <Web t={t} url={inmobiliaria.web} imagen={webInes} alt={t("Portada de Residencial Santa Inés, con la fachada del edificio de departamentos")} />
            <div className="lg:order-last">
              <h3 className="text-2xl font-bold">{t("Prueba el bloqueo")}</h3>
              <p className="mt-3 text-lg">{t("Toma un departamento con el vendedor A. Luego cambia al vendedor B e intenta tomar el mismo.")}</p>
              <Hecho t={t} con={inmobiliaria.tecnologias} privado />
            </div>
            <Plano idioma={idioma} />
          </div>
          <div className={`${ANCHO} mt-24`}>
            <h3 className="punto text-6xl sm:text-7xl">{t("¿Este voucher ya se usó?")}</h3>
            <div className="mt-5 mb-8 grid gap-x-14 gap-y-4 text-lg lg:grid-cols-2">
              <p>{t("Un mismo pago puede llegar dos veces: una como captura y otra como foto. La IA lee el número de operación y el sistema avisa si otra venta ya lo tiene. Fíjate en los dos primeros: son el mismo pago.")}</p>
              <p>{t("En la prueba piloto leímos 499 archivos, entre vouchers reales y copias giradas, borrosas u oscuras. Acertó en el 96 % de los originales y solo dio 8 números equivocados en total.")}</p>
            </div>
            <Vouchers idioma={idioma} />
          </div>
        </section>
      </main>

      <section id="experiencia" className="relative isolate pt-16 pb-32 text-noche sm:pt-20">
        <Fondo tono="fuego" />
        <div className={`${ANCHO} grid gap-x-14 gap-y-14 lg:grid-cols-2`}>
          <div>
            <h2 className="punto text-7xl">{t("Experiencia y estudios")}</h2>
            <ul className="mt-8 space-y-7">
              {experiencia.map((e) => (
                <li key={e.lugar}>
                  <h3 className="text-xl leading-snug font-bold">{t(e.lugar)}</h3>
                  <p className="font-medium">{t(e.fecha)}</p>
                  <p className="mt-1">{t(e.detalle)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="punto text-7xl">{t("Tecnologías")}</h2>
            <dl className="mt-8 space-y-5">
              {tecnologias.map((g) => <Dato key={g.grupo} nombre={t(g.grupo)}>{g.lista}</Dato>)}
              <Dato nombre={t("Inglés")}>{t("Lectura avanzada, conversación en práctica")}</Dato>
            </dl>
          </div>
        </div>
      </section>

      <footer id="contacto" className="relative isolate pt-16 pb-24 text-noche sm:pt-20">
        <Fondo tono="blanco" />
        <div className={ANCHO}>
          <h2 className="punto text-[clamp(4.5rem,24vw,6rem)] sm:text-9xl">{t("Contacto")}</h2>
          <p className="mt-8 text-xl break-words sm:text-3xl"><a className="enlace" href={`mailto:${correo}`}>{correo}</a></p>
          <p className="mt-6 flex flex-wrap gap-x-7">
            <a className="enlace py-2" href={linkedin}>LinkedIn</a>
            <a className="enlace py-2" href={github}>GitHub</a>
            <a className="enlace py-2" href={cv} download>{t("CV en PDF")}</a>
          </p>
          <p className="mt-4">{t("Trujillo, Perú")}</p>
        </div>
      </footer>
    </>
  );
}

// Piezas pequeñas que se repiten en la página.

type Traduce = ReturnType<typeof traductor>;

function Dato({ nombre, children }: { nombre: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-bold">{nombre}</dt>
      <dd className="leading-snug">{children}</dd>
    </div>
  );
}

function Lista({ puntos }: { puntos: string[] }) {
  return <ul className="marcas space-y-3">{puntos.map((p) => <li key={p}>{p}</li>)}</ul>;
}

// Captura de una web en uso, con su enlace.
function Web({ t, url, imagen, alt }: { t: Traduce; url: string; imagen: StaticImageData; alt: string }) {
  return (
    <figure>
      <a href={url} className="block"><Image src={imagen} alt={alt} sizes="(min-width: 1024px) 600px, 100vw" className="pixel w-full" /></a>
      <figcaption className="mt-3">{t("En uso hoy:")} <a className="enlace inline-block py-1" href={url}>{new URL(url).host.replace("www.", "")}</a></figcaption>
    </figure>
  );
}

function Hecho({ t, con, privado }: { t: Traduce; con: string[]; privado?: boolean }) {
  return <p className="mt-8"><strong className="font-semibold">{t("Hecho con")}</strong> {con.join(", ")}.{privado && ` ${t("El código es privado.")}`}</p>;
}
