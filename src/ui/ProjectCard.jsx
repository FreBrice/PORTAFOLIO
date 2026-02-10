import React, { useState } from "react";
import Card from "./Card";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Button from '../ui/Button';

export default function ProjectCard({
  title,
  description,
  image,
  tags = [],
  githubUrl,
  liveUrl,
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card variant="interactive">
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Imagen del proyecto */}
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-500 ease-in-out transform hover:scale-100"
        />
        {/* Overlay al pasar el ratón */}
        <div
          className={`absolute inset-0 bg-dark/70 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex space-x-3">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-dark p-2 rounded-full hover:bg-primary hover:text-white transition-colors"
                aria-label="Ver código en GitHub"
              >
                <FaGithub size={20} />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-dark p-2 rounded-full hover:bg-accent hover:text-white transition-colors"
                aria-label="Ver proyecto en vivo"
              >
                <FaExternalLinkAlt size={20} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Información del proyecto */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-light mb-2">
          {title}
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

        {/* Enlaces */}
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
