import React from 'react'
import SectionTitle from '../ui/SectionTitle'
import ProjectCard from '../ui/ProjectCard'
import Button from '../ui/Button'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id='projects' className='bg-dark py-20'>
      <div className="container-section">
        <SectionTitle 
          title="Mis Proyectos" 
          subtitle="Una selección de los trabajos que he realizado recientemente"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
           <ProjectCard 
           key={project.id}
              id={project.id}
              title={project.title}
              description={project.description}
              image={project.image || '/programador.png'}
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
