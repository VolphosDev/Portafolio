# Portafolio de Charlie Morales

![Portada del portafolio, con una computadora pixelada](docs/portada.jpg)

Mi página personal, hecha con Next.js, React, TypeScript y Tailwind. No usa backend.

- La computadora de la portada sigue el puntero con la mirada.
- Los diagramas muestran el recorrido de cada proceso de Semantika y Goat Duelist.
- Está en español (`/`) y en inglés (`/en`). Al entrar usa el idioma del navegador, y el interruptor de arriba lo cambia.
- Dos demostraciones: el bloqueo de departamentos y la detección de vouchers repetidos, con datos inventados.

## Verla en tu computadora

Necesitas Node.js 20.9 o superior. En esta carpeta:

```
npm install
npm run dev
```

Luego abre http://localhost:3002

## Qué archivo cambiar

- `src/data/portafolio.ts`: textos de los proyectos, experiencia, tecnologías y enlaces.
- `src/data/sistemas.ts`: diagramas y los nueve agentes de Semantika.
- `src/data/ingles.ts`: la traducción. Si cambias un texto en español, cambia también aquí su original.
- `public/cv-charlie-morales.pdf`: el CV que se descarga.
- `src/imagenes/`: capturas de los proyectos.

## Publicarla

`npm run build` comprueba que todo esté bien. Después se importa el repositorio en Vercel, sin configurar nada más.
