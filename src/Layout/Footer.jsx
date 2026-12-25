import React from "react";
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-secondary text-white">
      <div className="container-section py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo y descripción */}
          <div>
            <Link to="/" className="text-2xl font-bold text-primary">
              Mi<span className="text-accent">Portafolio</span>
            </Link>
            <p className="mt-4 text-gray-300">
              Desarrollador web full stack en Madrid. Construyo interfaces
              modernas, accesibles y con buenas prácticas.
            </p>
          </div>
          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/#hero"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to="/#about"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Sobre Mí
                </Link>
              </li>
              <li>
                <Link
                  to="/#skills"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Habilidades
                </Link>
              </li>
              <li>
                <Link
                  to="/#projects"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Proyectos
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          {/* Redes sociales */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Conecta Conmigo</h3>
            <div className="flex space-x-4">
              <a
                href="https://github.com/FreBrice"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/fredy-brice%C3%B1o-311367291/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={24} />
              </a>
              <a
                href="mailto:fredyhy85@gmail.com"
                className="text-gray-300 hover:text-primary transition-colors"
                aria-label="Email"
              >
                <FaEnvelope size={24} />
              </a>
            </div>
          </div>
        </div>
        {/* Línea divisoria */}
        <hr className="my-8 border-gray-700" />

        {/* Copyright y botón para volver arriba */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Fredy Briceño. Todos los derechos
            reservados.
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 flex items-center text-gray-300 hover:text-primary transition-colors"
            aria-label="Volver arriba"
          >
            <span className="mr-2">Volver arriba</span>
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
