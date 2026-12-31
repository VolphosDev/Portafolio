import { NextResponse, type NextRequest } from "next/server";

// Al entrar a "/", quien usa el navegador en otro idioma pasa a la versión en inglés.
// Si ya eligió un idioma con el interruptor, se respeta su elección.
export function proxy(request: NextRequest) {
  const elegido = request.cookies.get("idioma")?.value;
  const idioma = elegido === "es" || elegido === "en" ? elegido : preferido(request.headers.get("accept-language"));
  if (idioma === "es") return NextResponse.next();
  const destino = request.nextUrl.clone();
  destino.pathname = "/en";
  return NextResponse.redirect(destino);
}

// El encabezado llega así: "en-US,en;q=0.9,es;q=0.8". Un q mayor significa más preferido.
function preferido(encabezado: string | null) {
  const idiomas = (encabezado ?? "")
    .split(",")
    .map((parte) => {
      const [codigo, ...datos] = parte.trim().toLowerCase().split(";");
      const q = datos.find((d) => d.trim().startsWith("q="));
      return { codigo: codigo.split("-")[0], q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter((i) => i.codigo && i.codigo !== "*" && i.q > 0)
    .sort((a, b) => b.q - a.q);
  if (idiomas.length === 0) return "es"; // buscadores y otros programas que no lo indican
  return idiomas.find((i) => i.codigo === "es" || i.codigo === "en")?.codigo ?? "en";
}

export const config = { matcher: "/" };
