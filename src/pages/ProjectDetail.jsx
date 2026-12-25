import React from "react";
import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { getProjectById } from "../data/projects";

export default function ProjectDetail() {
  const { projectId } = useParams();
  // Fuente única de datos (src/data/projects.js): lookup síncrono.
  // Antes había una lista local duplicada que no coincidía con el listado
  // (2 vs 4 proyectos) y una carga "de API" simulada con 500 ms de espera.
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light dark:bg-dark">
        <div className="text-center max-w-md p-8 bg-dark shadow-lg rounded-lg">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
          <p className="text-gray-400 mb-6">Proyecto no encontrado</p>
          <Link to="/#projects" className="btn-primary">
            Volver a proyectos
          </Link>
        </div>
      </div>
    );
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
              src={project.image || "/programador.png"}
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
                {project.longDescription || project.description}
              </p>

              {project.features && project.features.length > 0 && (
                <>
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
                </>
              )}

              {project.technologies && project.technologies.length > 0 && (
                <>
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
                </>
              )}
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
                        src={img || "/programador.png"}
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
