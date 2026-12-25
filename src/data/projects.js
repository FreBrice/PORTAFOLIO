// Fuente única de datos de proyectos (F5).
// Antes existían dos listas que no coincidían: Projects.jsx tenía 4 proyectos
// sin id y ProjectDetail.jsx otros 2 con ids, así que el detalle era
// inalcanzable desde el listado. Ahora ambos componentes importan de aquí.
// Las imágenes apuntan a /public (F6): antes referenciaban
// /src/assets/projects/*, que no existe y daba 404.
// No hay liveUrl ni gallery: no existen demos ni capturas reales todavía;
// si añades alguna, el botón "Demo" y la sección "Galería" aparecerán solos.
export const projects = [
  {
    id: "ecommerce-dashboard",
    title: "E-commerce Dashboard",
    description:
      "Panel de administración para tienda online con análisis de ventas y gestión de productos.",
    longDescription:
      "Este dashboard de e-commerce proporciona una interfaz intuitiva para gestionar productos, pedidos, clientes y análisis de ventas. Incluye gráficos para visualizar métricas clave, sistema de notificaciones y panel de administración de usuarios con diferentes roles y permisos.",
    image: "/portfolio1.jpeg",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/FreBrice",
    features: [
      "Panel de análisis con métricas en tiempo real",
      "Gestión completa de inventario y productos",
      "Sistema de pedidos con múltiples estados",
      "Gestión de clientes y segmentación",
      "Reportes personalizables y exportables",
    ],
    technologies: [
      "Frontend: React, Tailwind CSS, Chart.js",
      "Backend: Node.js, Express",
      "Base de datos: MongoDB",
      "Autenticación: JWT",
    ],
  },
  {
    id: "task-app",
    title: "Aplicación de Tareas",
    description:
      "App de gestión de tareas con autenticación, categorías y recordatorios.",
    longDescription:
      "Una aplicación completa para la gestión de tareas personales y profesionales. Permite organizar tareas por proyectos y categorías, establecer fechas límite, prioridades y recordatorios. Cuenta con un sistema de autenticación seguro, almacenamiento en la nube y sincronización entre dispositivos.",
    image: "/portfolio2.jpg",
    tags: ["React", "Firebase", "Tailwind CSS"],
    githubUrl: "https://github.com/FreBrice",
    features: [
      "Organización de tareas por proyectos y etiquetas",
      "Sistema de recordatorios y notificaciones",
      "Modo oscuro/claro personalizable",
      "Sincronización entre múltiples dispositivos",
      "Funcionalidad offline",
    ],
    technologies: [
      "React para la interfaz de usuario",
      "Firebase Authentication para la autenticación",
      "Firestore para la base de datos",
      "Tailwind CSS para los estilos",
      "PWA para funcionalidad offline",
    ],
  },
  {
    id: "portafolio-personal",
    title: "Portafolio Personal",
    description:
      "Portafolio web profesional con secciones para proyectos, habilidades y contacto.",
    image: "/portfolio3.png",
    tags: ["React", "Vite", "Tailwind CSS", "Node.js"],
    githubUrl: "https://github.com/FreBrice",
  },
  {
    id: "weather-app",
    title: "Aplicación del Clima",
    description:
      "Aplicación que muestra el clima actual y pronóstico de cualquier ciudad.",
    image: "/portfolio4.png",
    tags: ["React", "API Integration", "CSS"],
    githubUrl: "https://github.com/FreBrice",
  },
];

export function getProjectById(id) {
  return projects.find((project) => project.id === id);
}
