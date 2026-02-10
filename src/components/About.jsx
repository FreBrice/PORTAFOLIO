import React from "react";
import { FaCode, FaLaptopCode, FaMobileAlt, FaServer } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

export default function About() {
  const services = [
    {
      icon: <FaCode className="h-8 w-8 text-primary" />,
      title: "Desarrollo Frontend",
      description:
        "Creo interfaces modernas, responsivas y accesibles utilizando React, Tailwind CSS y otras tecnologías frontend de vanguardia.",
    },
    {
      icon: <FaServer className="h-8 w-8 text-primary" />,
      title: "Desarrollo Backend",
      description:
        "Desarrollo APIs robustas y escalables con Node.js, Express y bases de datos SQL/NoSQL para potenciar tus aplicaciones.",
    },
    {
      icon: <FaLaptopCode className="h-8 w-8 text-primary" />,
      title: "Desarrollo Full Stack",
      description:
        "Combino mis habilidades frontend y backend para crear aplicaciones web completas y coherentes de principio a fin.",
    },
    {
      icon: <FaMobileAlt className="h-8 w-8 text-primary" />,
      title: "Desarrollo Responsive",
      description:
        "Aseguro que tus aplicaciones se vean y funcionen perfectamente en todos los dispositivos y tamaños de pantalla.",
    },
  ];

  return (
    <section id="about" className="bg-dark py-20">
      <div className="container-section">
        <SectionTitle
          title="Sobre Mí"
          subtitle="Conoce un poco más sobre mi trayectoria y lo que puedo ofrecerte"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Imagen o gráfico */}
          <div className="relative">
            <div className="bg-gray-800 rounded-lg p-6 relative z-10">
              <img
                src="/programador.png"
                alt="picando código"
                className="rounded-lg shadow-lg w-full h-auto"
                onError={(e) => (e.target.src = "perfil.jpg")}
              />
            </div>

            {/*Elementos decorativos */}
            <div className="absolute top-10 -left-5 w-full h-full bg-primary/20 rounded-lg -z-10 transform -rotate-3"></div>
          </div>

          {/*Información personal */}
          <div>
            <h3 className="text-2xl font-bold text-light mb-4">
              Desarrollador Web con pasión por crear soluciones digitales
              efectivas
            </h3>

            <p className="text-gray-400 mb-6">
              Me mantengo a la vanguardia en tecnologias para el desarrollo web,
              me especializo en crear aplicaciones modernas, rápidas y fáciles
              de usar. Mi enfoque combina diseño atractivo con código limpio y
              mantenible.
            </p>

            <p className="text-gray-400 mb-6">
              Me apasiona aprender nuevas tecnologías y metodologías para estar
              siempre a la vanguardia del desarrollo web. Creo firmemente en la
              importancia de la usabilidad, accesibilidad y rendimiento en cada
              proyecto.
            </p>

            {/* Datos personales */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div>
                <p className="text-gray-400">
                  <span className="font-semibold">Nombre:</span> Fredy A.
                  Briceño Beraún
                </p>
                <p className="text-gray-400">
                  <span className="font-semibold">Email:</span>{" "}
                  fredyhy85@gmail.com
                </p>
              </div>
              <div>
                <p className="text-gray-400">
                  <span className="font-semibold">Ubicación:</span> Madrid,
                  España
                </p>
                <p className="text-gray-400">
                  <span className="font-semibold">Disponibilidad:</span> Tiempo
                  Completo
                </p>
              </div>
            </div>

            {/* Botón de CV */}
            <a
              href="/Fredy.pdf"
              download="Fredy.pdf"
              className="inline-block px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              target="_blank"
              rel="noopener noreferrer"
            >
              Descargar CV
            </a>
          </div>
        </div>
        {/* Servicios o especialidades */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-light mb-8 text-center">
            Lo que ofrezco
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-700"
              >
                <div className="mb-4">{service.icon}</div>
                <h4 className="text-xl font-bold text-light mb-2">
                  {service.title}
                </h4>
                <p className="text-gray-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
