import React from "react";
import { Link } from "react-router-dom";
import Card from "./Card";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Button from "../ui/Button";

export default function ProjectCard({
  id,
  title,
  description,
  image,
  tags = [],
  githubUrl,
  liveUrl,
}) {
  // F5: la tarjeta lleva al detalle del proyecto (fuente única con ids en
  // src/data/projects.js). Antes el detalle era inalcanzable desde el listado.
  const detailPath = id ? `/proyecto/${id}` : null;

  return (
    <Card variant="interactive">
      <div className="relative overflow-hidden group">
        {/* Imagen: enlace al detalle. tabIndex=-1 + aria-hidden para no
            duplicar el tab stop del enlace visible del título. */}
        {detailPath ? (
          <Link to={detailPath} className="block" tabIndex={-1} aria-hidden="true">
            <img
              src={image}
              alt=""
              className="w-full h-48 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
          </Link>
        ) : (
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        )}

        {/* Overlay decorativo (F9): sin enlaces dentro. Antes había <a>
            duplicados de los botones de abajo que quedaban focusables pero
            invisibles (opacity-0) e inalcanzables en táctil. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dark/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <span className="bg-primary text-white text-sm font-medium px-4 py-2 rounded-full">
            Ver detalle
          </span>
        </div>
      </div>

      {/* Información del proyecto */}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2">
          {detailPath ? (
            <Link
              to={detailPath}
              className="text-light hover:text-primary transition-colors"
            >
              {title}
            </Link>
          ) : (
            <span className="text-light">{title}</span>
          )}
        </h3>
        <p className="text-gray-400 mb-4">{description}</p>

        {/* Etiquetas de tecnologías */}
        <div className="flex flex-wrap mt-2 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-700 text-xs px-2 py-1 rounded mr-2 mb-2"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Enlaces: siempre visibles, válidos para ratón, teclado y táctil */}
        <div className="flex space-x-3 mt-auto">
          {githubUrl && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(githubUrl, "_blank")}
            >
              <FaGithub className="mr-2" />
              Código
            </Button>
          )}
          {liveUrl && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => window.open(liveUrl, "_blank")}
            >
              <FaExternalLinkAlt className="mr-2" />
              Demo
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
