import React from 'react'
import { Link } from 'react-router-dom';
import { FaArrowDown, FaGithub, FaLinkedin } from 'react-icons/fa';
import Button from '../ui/Button';

export default function Hero() {
  return (
    <section id='hero' className="relative bg-gradient-to-br from-light to-gray-100 min-h-screen flex items-center">
      <div className="container-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texto principal */}
          <div className="text-center lg:text-left">
            <p className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-6">
              Desarrollador Web Full Stack
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark text-light mb-6 leading-tight">
              Hola, soy <span className="text-primary">Fredy Briceño</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0">
              Desarrollo soluciones web modernas y accesibles con las últimas tecnologías. Especializado en crear experiencias digitales excepcionales.
            </p>
            
            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                onClick={() => {
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contáctame
              </Button>
              <Button 
                variant="secondary" 
                size="lg" 
                onClick={() => {
                  document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Ver Proyectos
              </Button>
            </div>
            
            {/* Redes sociales */}
            <div className="mt-8 flex justify-center lg:justify-start space-x-4">
              <a
                href="https://github.com/FreBrice"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/fredy-brice%C3%B1o-311367291/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
          
          {/* Imagen o ilustración */}
          <div className="flex justify-center lg:justify-end relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-primary/10 p-2 animated-border">
              <div className="w-full h-full rounded-full overflow-hidden bg-gray-800">
                {/* Aquí puedes agregar tu imagen */}
                <img 
                  src="/perfil.jpg" 
                  alt="Tu Nombre" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'fredy.jpg';
                  }}
                />
              </div>
            </div>
            
            {/* Elementos decorativos */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent/20 rounded-lg blur-lg"></div>
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-lg"></div>
          </div>
        </div>
        
        {/* Flecha para scroll */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button 
            className="bg-white p-3 rounded-full shadow-lg text-primary"
            onClick={() => {
              document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll hacia abajo"
          >
            <FaArrowDown />
          </button>
        </div>
      </div>
    </section>
  )
}