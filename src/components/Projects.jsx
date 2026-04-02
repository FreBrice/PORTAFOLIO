import React from 'react'
import SectionTitle from '../ui/SectionTitle'
import ProjectCard from '../ui/ProjectCard'
import Button from '../ui/Button'

export default function Projects() {

  const projects = [
    {
      title: "E-commerce Dashboard",
      description: "Panel de administración para tienda online con análisis de ventas y gestión de productos.",
      image: "portfolio1.jpeg",
      tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      githubUrl: "https://github.com/FreBrice/ecommerce-dashboard",
      liveUrl: "https://ecommerce-dashboard.ejemplo.com"
    },
    {
      title: "Aplicación de Tareas",
      description: "App de gestión de tareas con autenticación, categorías y recordatorios.",
      image: "portfolio2.jpg",
      tags: ["React", "Firebase", "Tailwind CSS"],
      githubUrl: "https://github.com/FreBrice/task-app",
      liveUrl: "https://task-app.ejemplo.com"
    },
    {
      title: "Portafolio Personal",
      description: "Portafolio web profesional con secciones para proyectos, habilidades y contacto.",
      image: "portfolio3.png",
      tags: ["React", "Vite", "Tailwind CSS", "Node.js"],
      githubUrl: "https://github.com/FreBrice/portfolio",
      liveUrl: "https://portafolio.ejemplo.com"
    },
    {
      title: "Aplicación del Clima",
      description: "Aplicación que muestra el clima actual y pronóstico de cualquier ciudad.",
      image: "portfolio4.png",
      tags: ["React", "API Integration", "CSS"],
      githubUrl: "https://github.com/FreBrice/weather-app",
      liveUrl: "https://weather-app.ejemplo.com"
    }
  ]

  return (
    <section id='projects' className='bg-dark py-20'>
      <div className="container-section">
        <SectionTitle 
          title="Mis Proyectos" 
          subtitle="Una selección de los trabajos que he realizado recientemente"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
           <ProjectCard 
           key={index}
              title={project.title}
              description={project.description}
              image={project.image || `https://via.placeholder.com/600x400?text=${project.title}`}
              tags={project.tags}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
           />
          ))}
        </div>
        
        {/* Botón para ver más proyectos */}
        <div className="mt-12 text-center">
          <Button 
            variant="secondary"
            size="lg"
            onClick={() => window.open('https://github.com/FreBrice', '_blank')}
          >
            Ver Más Proyectos
          </Button>
        </div>
      </div>
    </section>
  )
}
