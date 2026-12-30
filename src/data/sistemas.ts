// Los diagramas de cada sistema. Salen de su código y de sus documentos, resumidos.

export type Nodo = {
  id: string;
  nombre: string;
  detalle: string;
  tipo: "interfaz" | "módulo" | "datos" | "externo";
  col: number;
  fila: number;
  ancho?: number;
};
export type Sistema = {
  nombre: string;
  pregunta: string;
  nodos: Nodo[];
  enlaces: string[]; // "origen-destino"
  flujos: { nombre: string; enlaces: string[]; pasos: { en: string; texto: string }[] }[];
};

export const sistemaSemantika: Sistema = {
  nombre: "Semantika",
  pregunta: "Elige un proceso y sigue su recorrido:",
  nodos: [
    { id: "app", nombre: "Aplicación web", detalle: "React y TypeScript, en Vercel", tipo: "interfaz", col: 1, fila: 0, ancho: 3 },
    { id: "api", nombre: "API de Semantika", detalle: "Spring Boot: sesión con JWT, permisos y datos separados por colegio", tipo: "módulo", col: 0, fila: 1, ancho: 5 },
    { id: "material", nombre: "Material", detalle: "Extrae y divide textos", tipo: "módulo", col: 0, fila: 2 },
    { id: "generador", nombre: "Generador", detalle: "Escribe preguntas", tipo: "módulo", col: 1, fila: 2 },
    { id: "filtro", nombre: "Filtro de agentes", detalle: "Revisan y corrigen", tipo: "módulo", col: 2, fila: 2 },
    { id: "juez", nombre: "Juez de IA", detalle: "Califica y explica", tipo: "módulo", col: 3, fila: 2 },
    { id: "comite", nombre: "Comité de nivel", detalle: "Agentes que debaten", tipo: "módulo", col: 4, fila: 2 },
    { id: "mongo", nombre: "MongoDB", detalle: "Archivos originales", tipo: "datos", col: 0, fila: 3 },
    { id: "qdrant", nombre: "Qdrant", detalle: "Búsqueda por significado", tipo: "datos", col: 1, fila: 3 },
    { id: "postgres", nombre: "PostgreSQL", detalle: "Cursos, notas y avance", tipo: "datos", col: 2, fila: 3 },
    { id: "gemini", nombre: "Gemini", detalle: "Modelo de lenguaje", tipo: "externo", col: 3, fila: 3 },
    { id: "reglas", nombre: "Verificador", detalle: "Reglas fijas, sin IA", tipo: "módulo", col: 4, fila: 3 },
  ],
  enlaces: [
    "app-api", "api-material", "api-generador", "api-juez", "api-comite", "material-mongo", "material-qdrant",
    "generador-qdrant", "generador-gemini", "generador-filtro", "filtro-gemini", "filtro-postgres",
    "juez-gemini", "juez-postgres", "comite-gemini", "comite-reglas",
  ],
  flujos: [
    {
      nombre: "Subir material",
      enlaces: ["app-api", "api-material", "material-mongo", "material-qdrant"],
      pasos: [
        { en: "app", texto: "El docente sube un PDF o DOCX." },
        { en: "material", texto: "Saca el texto y lo divide en fragmentos." },
        { en: "qdrant", texto: "Guarda los fragmentos para encontrarlos por su significado." },
      ],
    },
    {
      nombre: "Crear preguntas",
      enlaces: ["app-api", "api-generador", "generador-qdrant", "generador-gemini", "generador-filtro", "filtro-gemini", "filtro-postgres"],
      pasos: [
        { en: "qdrant", texto: "Entrega solo los fragmentos que sirven para el tema." },
        { en: "generador", texto: "Escribe más preguntas de las necesarias, porque varias se van a descartar." },
        { en: "filtro", texto: "Cada agente busca un tipo de error distinto. Lo que falla se corrige o se descarta." },
        { en: "postgres", texto: "Guarda las que pasan como pendientes." },
        { en: "app", texto: "El docente las edita o las aprueba. Recién ahí las ve el alumno." },
      ],
    },
    {
      nombre: "Calificar",
      enlaces: ["app-api", "api-juez", "juez-gemini", "juez-postgres"],
      pasos: [
        { en: "app", texto: "El alumno responde por texto o por voz." },
        { en: "juez", texto: "Quita las órdenes escritas para engañar a la IA, califica y explica." },
        { en: "postgres", texto: "La nota se calcula y se guarda en el servidor." },
      ],
    },
    {
      nombre: "Decidir el nivel",
      enlaces: ["app-api", "api-comite", "comite-gemini", "comite-reglas"],
      pasos: [
        { en: "comite", texto: "Varios agentes debaten y proponen el siguiente nivel." },
        { en: "reglas", texto: "Compara la propuesta con el desempeño y puede vetarla." },
        { en: "app", texto: "El alumno ve su nota, la explicación y su nivel." },
      ],
    },
  ],
};

export const sistemaGoat: Sistema = {
  nombre: "Goat Duelist",
  pregunta: "¿Qué pasa cuando alguien paga? Elige un caso:",
  nodos: [
    { id: "tienda", nombre: "Tienda", detalle: "Catálogo, carrito y pago", tipo: "interfaz", col: 1, fila: 0 },
    { id: "paneles", nombre: "Paneles internos", detalle: "Administración y ventas", tipo: "interfaz", col: 3, fila: 0 },
    { id: "api", nombre: "API REST", detalle: "Spring Boot: sesión con JWT, roles y límite de peticiones", tipo: "módulo", col: 0, fila: 1, ancho: 5 },
    { id: "catalogo", nombre: "Catálogo", detalle: "Productos y preventas", tipo: "módulo", col: 0, fila: 2 },
    { id: "eventos", nombre: "Eventos", detalle: "Torneos e inscripciones", tipo: "módulo", col: 1, fila: 2 },
    { id: "compras", nombre: "Compras y pagos", detalle: "Reserva de stock, cobro y confirmación", tipo: "módulo", col: 2, fila: 2, ancho: 2 },
    { id: "tareas", nombre: "Tareas", detalle: "Se ejecutan solas", tipo: "módulo", col: 4, fila: 2 },
    { id: "imagekit", nombre: "ImageKit", detalle: "Imágenes", tipo: "externo", col: 0, fila: 3 },
    { id: "postgres", nombre: "PostgreSQL", detalle: "Stock, órdenes y pagos", tipo: "datos", col: 1, fila: 3 },
    { id: "correo", nombre: "Correo", detalle: "Avisos de compra", tipo: "externo", col: 2, fila: 3 },
    { id: "izipay", nombre: "Izipay", detalle: "Tarjetas", tipo: "externo", col: 3, fila: 3 },
    { id: "culqi", nombre: "Culqi", detalle: "Yape y tarjetas", tipo: "externo", col: 4, fila: 3 },
  ],
  enlaces: [
    "tienda-api", "paneles-api", "api-catalogo", "api-eventos", "api-compras", "catalogo-imagekit", "catalogo-postgres",
    "eventos-postgres", "compras-postgres", "compras-correo", "compras-izipay", "compras-culqi", "tareas-compras",
  ],
  flujos: [
    {
      nombre: "Tarjeta con Izipay",
      enlaces: ["tienda-api", "api-compras", "compras-postgres", "compras-izipay", "compras-correo"],
      pasos: [
        { en: "tienda", texto: "El cliente confirma su carrito." },
        { en: "compras", texto: "Revisa el stock, lo reserva y crea la orden." },
        { en: "izipay", texto: "Cobra en su propio formulario. La tarjeta no pasa por nuestro servidor." },
        { en: "api", texto: "Recibe el aviso del cobro y comprueba que la firma sea de Izipay." },
        { en: "postgres", texto: "Guarda el pago y marca la orden como pagada." },
        { en: "correo", texto: "Avisa al cliente y al personal de la tienda." },
      ],
    },
    {
      nombre: "Yape con Culqi",
      enlaces: ["tienda-api", "api-compras", "compras-postgres", "compras-culqi", "compras-correo"],
      pasos: [
        { en: "tienda", texto: "El cliente elige Yape, con QR o con código de aprobación." },
        { en: "compras", texto: "Reserva el stock y crea la orden." },
        { en: "culqi", texto: "Cobra y avisa a la API cuando se paga el QR." },
        { en: "compras", texto: "No confía solo en ese aviso: consulta la orden en Culqi antes de confirmarla." },
        { en: "postgres", texto: "Guarda el pago y marca la orden como pagada." },
        { en: "correo", texto: "Avisa al cliente y al personal de la tienda." },
      ],
    },
    {
      nombre: "Reserva vencida",
      enlaces: ["tareas-compras", "compras-izipay", "compras-postgres"],
      pasos: [
        { en: "tareas", texto: "Cada minuto busca órdenes que siguen sin pago y ya vencieron." },
        { en: "izipay", texto: "La API le consulta si cobró esa orden, por si el aviso del pago nunca llegó." },
        { en: "compras", texto: "Si Izipay cobró, confirma la compra. Si no, la cancela y libera el stock. Si no responde, espera." },
      ],
    },
  ],
};

// Los nueve agentes por los que pasa una pregunta del banco, en orden. Fuente: código de diciembre de 2026.
export const agentes = [
  { nombre: "Selector", hace: "Elige qué partes del material sirven para el tema." },
  { nombre: "Generador", hace: "Decide qué se pregunta, la respuesta y los errores típicos." },
  { nombre: "Verificador", hace: "Comprueba que el material respalde la respuesta y mide su nivel." },
  { nombre: "Redactor", hace: "La escribe para la edad del alumno sin volverla más fácil." },
  { nombre: "Corrector", hace: "Empareja las alternativas si la correcta se nota por ser más larga." },
  { nombre: "Lector", hace: "La lee como el alumno, sin el material, y avisa si le falta algo." },
  { nombre: "Resolvedor", hace: "La responde sin conocer la clave. Si no coincide, algo está mal." },
  { nombre: "Reparador", hace: "Cambia las alternativas que también resultaron correctas." },
  { nombre: "Revisor", hace: "La juzga como un profesor del curso, también sin ver la clave." },
];
