// Todo el texto de los proyectos y la experiencia vive aquí. Para cambiar algo, edita este archivo.

export const correo = "moralesbenitescharlie@gmail.com";
export const github = "https://github.com/VolphosDev";
export const linkedin = "https://www.linkedin.com/in/charlie-morales-benites";
export const cv = "/cv-charlie-morales.pdf";

export const semantika = {
  resumen:
    "Plataforma web para colegios. A partir del material de cada curso prepara un banco de preguntas, que el docente revisa, y califica las respuestas con IA.",
  tecnologias: ["React", "TypeScript", "Java 21", "Spring Boot", "LangChain4j", "Gemini", "PostgreSQL", "MongoDB", "Qdrant", "Docker"],
  funciones: [
    {
      para: "Alumnos",
      lista: ["Practican por escrito, en voz alta, con videos o con imágenes.", "Repasan con hojas escritas a partir del material de clase.", "Compiten en la liga del salón y contra el jefe de la semana."],
    },
    {
      para: "Docentes",
      lista: ["Suben un PDF y reciben preguntas, hojas de repaso y un mapa conceptual.", "Corrigen y aprueban lo que preparó la IA.", "Reciben una alerta temprana de los alumnos que conviene acompañar."],
    },
    {
      para: "Colegios",
      lista: ["Trabajan por separado: ninguno ve los datos de otro.", "Registran a muchos alumnos a la vez y reparten permisos.", "Guardan un historial de acciones que no se puede modificar."],
    },
  ],
  enlaces: [
    { texto: "Código del frontend", url: "https://github.com/VolphosDev/smart-assess" },
    { texto: "Código del backend", url: "https://github.com/DanielRumay/TallerIntegrador/tree/feature/charla-con-aria" },
    { texto: "Abrir la aplicación (backend apagado temporalmente)", url: "https://semantika.vercel.app" },
  ],
};

export const inmobiliaria = {
  web: "https://residencial-santaines.com",
  resumen: "Los vendedores eligen el departamento sobre el plano del piso y ven al momento cuáles siguen libres.",
  aportes: [
    "Al atender a un cliente, el departamento queda bloqueado: dos vendedores no pueden vender el mismo.",
    "Inventario con editor de planos, ventas, usuarios y reclamaciones en un solo sistema.",
    "La ficha de separación se llena con los datos de la venta y sale en PDF, lista para firmar.",
    "Pruebas de carga con k6 de hasta 1000 vendedores simulados.",
  ],
  tecnologias: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Claude Haiku", "Docker", "Caddy", "k6"],
};

export const goat = {
  web: "https://www.goatduelist.com",
  resumen: "Tienda en línea de cartas y coleccionables, con torneos, preventas y gestión interna. Está en producción.",
  aportes: [
    "En un equipo, me encargué del proceso de compra y de los pagos con Izipay y Culqi.",
    "También trabajé en el panel administrativo, las preventas en dos pagos y los respaldos de la base de datos.",
    "Puse el sistema en producción. Tengo más de 400 commits entre la API y la interfaz.",
  ],
  tecnologias: ["Java 21", "Spring Boot 4", "React", "TypeScript", "PostgreSQL", "Docker", "Nginx", "Cloudflare"],
};

export const experiencia = [
  {
    lugar: "Residencial Santa Inés",
    fecha: "Octubre de 2026 a hoy",
    detalle: "Desarrollo full stack del sistema de reservas y ventas de departamentos.",
  },
  {
    lugar: "Goat Duelist S.A.C.",
    fecha: "Febrero de 2026 a hoy",
    detalle: "Desarrollo full stack de la tienda y la gestión interna. Ahora doy soporte.",
  },
  {
    lugar: "Poder Judicial del Perú, Corte Superior de Justicia de La Libertad",
    fecha: "Mayo a diciembre de 2026",
    detalle: "Voluntariado como desarrollador full stack.",
  },
  {
    lugar: "Universidad Privada Antenor Orrego",
    fecha: "2022 a 2026",
    detalle: "Estudios completados en Ingeniería de Computación y Sistemas.",
  },
];

export const tecnologias = [
  { grupo: "Frontend", lista: "React, Next.js, TypeScript, Angular, React Native" },
  { grupo: "Backend", lista: "Java, Spring Boot, Spring Security, JPA, Python, Flask" },
  { grupo: "Datos", lista: "PostgreSQL, MySQL, SQL Server, MongoDB, Qdrant" },
  { grupo: "IA", lista: "LangChain4j, Gemini, Claude, RAG, n8n" },
  { grupo: "Pruebas y despliegue", lista: "Playwright, k6, Docker, Terraform, AWS (EC2), Git" },
];
