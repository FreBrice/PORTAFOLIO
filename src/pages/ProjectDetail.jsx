import React from "react";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// En una aplicación real, estos datos vendrían de una API o un CMS
const projectsData = [
  {
    id: "ecommerce-dashboard",
    title: "E-commerce Dashboard",
    description:
      "Panel de administración para tienda online con análisis de ventas y gestión de productos.",
    longDescription:
      "Este dashboard de e-commerce proporciona una interfaz intuitiva para gestionar productos, pedidos, clientes y análisis de ventas. Incluye gráficos para visualizar métricas clave, sistema de notificaciones y panel de administración de usuarios con diferentes roles y permisos.",
    image: "/src/assets/projects/project1.jpg",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/FreBrice/ecommerce-dashboard",
    liveUrl: "https://ecommerce-dashboard.ejemplo.com",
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
    gallery: [
      "/src/assets/projects/project1-1.jpg",
      "/src/assets/projects/project1-2.jpg",
      "/src/assets/projects/project1-3.jpg",
    ],
  },
  {
    id: "task-app",
    title: "Aplicación de Tareas",
    description:
      "App de gestión de tareas con autenticación, categorías y recordatorios.",
    longDescription:
      "Una aplicación completa para la gestión de tareas personales y profesionales. Permite organizar tareas por proyectos y categorías, establecer fechas límite, prioridades y recordatorios. Cuenta con un sistema de autenticación seguro, almacenamiento en la nube y sincronización entre dispositivos.",
    image: "/src/assets/projects/project2.jpg",
    tags: ["React", "Firebase", "Tailwind CSS"],
    githubUrl: "https://github.com/FreBrice/task-app",
    liveUrl: "https://task-app.ejemplo.com",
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
    gallery: [
      "/src/assets/projects/project2-1.jpg",
      "/src/assets/projects/project2-2.jpg",
    ],
  },
  // Otros proyectos...
  {
    id: "portfolio",
    title: "Portafolio Personal",
    description:
      "Portafolio web profesional con secciones para proyectos, habilidades y contacto.",
    longDescription:
      "Portafolio personal desarrollado con React y Vite que muestra de forma atractiva los proyectos, habilidades y experiencia profesional. Incluye animaciones fluidas, diseño responsivo y un formulario de contacto funcional.",
    image: "/portfolio3.png",
    tags: ["React", "Vite", "Tailwind CSS", "Node.js"],
    githubUrl: "https://github.com/FreBrice/portfolio",
    liveUrl: "https://portafolio.ejemplo.com",
    features: [
      "Diseño responsivo adaptado a todos los dispositivos",
      "Secciones: Hero, Sobre Mí, Habilidades, Proyectos y Contacto",
      "Animaciones y transiciones fluidas",
      "Formulario de contacto con validación",
      "Carga optimizada con Vite",
    ],
    technologies: [
      "Frontend: React 19, Vite",
      "Estilos: Tailwind CSS",
      "Routing: React Router",
      "Animaciones: Framer Motion",
    ],
    gallery: [],
  },
  {
    id: "weather-app",
    title: "Aplicación del Clima",
    description:
      "Aplicación que muestra el clima actual y pronóstico de cualquier ciudad.",
    longDescription:
      "Aplicación web que consume la API de OpenWeatherMap para mostrar el clima actual y el pronóstico de los próximos días de cualquier ciudad del mundo. Incluye búsqueda de ciudades, visualización de temperatura, humedad, viento y condiciones meteorológicas.",
    image: "/portfolio4.png",
    tags: ["React", "API Integration", "CSS"],
    githubUrl: "https://github.com/FreBrice/weather-app",
    liveUrl: "https://weather-app.ejemplo.com",
    features: [
      "Búsqueda de cualquier ciudad del mundo",
      "Clima actual con temperatura, humedad y viento",
      "Pronóstico de los próximos días",
      "Iconos dinámicos según las condiciones meteorológicas",
      "Geolocalización para detectar la ciudad del usuario",
    ],
    technologies: [
      "Frontend: React, CSS",
      "API: OpenWeatherMap",
      "Geolocalización: Geolocation API del navegador",
    ],
    gallery: [],
  },
];

export default function ProjectDetail() {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadProject = async () => {
      // Simular carga desde API
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (isMounted) {
        const foundProject = projectsData.find((p) => p.id === projectId);
        if (foundProject) {
          setProject(foundProject);
        } else {
          setError("Proyecto no encontrado");
        }
        setLoading(false);
      }
    };

    loadProject();

    return () => {
      isMounted = false; // Limpieza para evitar memory leaks
    };
  }, [projectId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-400">
            Cargando proyecto...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light dark:bg-dark">
        <div className="text-center max-w-md p-8 bg-dark shadow-lg rounded-lg">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <Link to="/#projects" className="btn-primary">
            Volver a proyectos
          </Link>
        </div>
      </div>
    );
  }

  if (!project) {
    return null;
  }
  return (
    <div className="pt-24 pb-16 bg-dark min-h-screen">
      <div className="container-section">
        {/* Botón volver */}
        <Link
          to="/#projects"
          className="inline-flex items-center text-gray-400 hover:text-primary mb-8"
        >
          <FaArrowLeft className="mr-2" />
          Volver a proyectos
        </Link>

        {/* Encabezado del proyecto */}
        <div className="bg-dark rounded-lg shadow-md overflow-hidden mb-8">
          <div className="relative h-64 md:h-96">
            <img
              src={
                project.image ||
                `https://via.placeholder.com/1200x600?text=${project.title}`
              }
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
              <div className="p-6 text-white">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  {project.title}
                </h1>
                <div className="flex flex-wrap">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-primary/20 text-white text-xs px-2 py-1 rounded mr-2 mb-2"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contenido del proyecto */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Descripción y características */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-dark rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-light mb-4">
                Descripción
              </h2>
              <p className="text-gray-400 mb-6">
                {project.longDescription}
              </p>

              <h3 className="text-xl font-bold text-light mb-3">
                Características
              </h3>
              <ul className="list-disc pl-5 text-gray-400 mb-6">
                {project.features.map((feature, index) => (
                  <li key={index} className="mb-2">
                    {feature}
                  </li>
                ))}
              </ul>

              <h3 className="text-xl font-bold text-light mb-3">
                Tecnologías Utilizadas
              </h3>
              <ul className="list-disc pl-5 text-gray-400">
                {project.technologies.map((tech, index) => (
                  <li key={index} className="mb-2">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Galería de imágenes */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-light mb-4">
                  Galería
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.gallery.map((img, index) => (
                    <div key={index} className="rounded-lg overflow-hidden">
                      <img
                        src={
                          img ||
                          `https://via.placeholder.com/600x400?text=Imagen+${index + 1}`
                        }
                        alt={`${project.title} - Imagen ${index + 1}`}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Enlaces y detalles adicionales */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-dark rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-light mb-4">
                Enlaces
              </h2>

              <div className="space-y-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full flex items-center justify-center"
                  >
                    <FaExternalLinkAlt className="mr-2" />
                    Ver Demo en Vivo
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full flex items-center justify-center"
                  >
                    <FaGithub className="mr-2" />
                    Ver Código Fuente
                  </a>
                )}
              </div>
            </div>

            {/* Tecnologías destacadas */}
            <div className="bg-dark rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-light mb-4">
                Tecnologías Destacadas
              </h2>

              <div className="flex flex-wrap">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Contacto rápido */}
            <div className="bg-primary bg-opacity-10  border border-primary border-opacity-20 rounded-lg p-6">
              <h2 className="text-xl font-bold text-primary mb-4">
                ¿Te interesa un proyecto similar?
              </h2>
              <p className="text-gray-400 mb-4">
                Puedo ayudarte a crear un proyecto adaptado a tus necesidades.
              </p>
              <Link
                to="/#contact"
                className="btn-primary w-full text-center block"
              >
                Contáctame
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
