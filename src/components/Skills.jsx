import React from 'react'
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, 
  FaDatabase, FaGitAlt, FaDocker 
} from 'react-icons/fa';
import { SiTailwindcss, SiExpress, SiMongodb, SiFirebase } from 'react-icons/si';
import SectionTitle from '../ui/SectionTitle'
import SkillBadge from '../ui/SkillBadge'

export default function Skills() {
   const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: <FaHtml5 />, level: 5 },
        { name: "CSS3", icon: <FaCss3Alt />, level: 5 },
        { name: "JavaScript", icon: <FaJs />, level: 4 },
        { name: "React", icon: <FaReact />, level: 4 },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 4 }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs />, level: 4 },
        { name: "Express", icon: <SiExpress />, level: 4 },
        { name: "MongoDB", icon: <SiMongodb />, level: 3 },
        { name: "SQL", icon: <FaDatabase />, level: 3 }
      ]
    },
    {
      title: "DevOps & Herramientas",
      skills: [
        { name: "Git", icon: <FaGitAlt />, level: 4 },
        { name: "Docker", icon: <FaDocker />, level: 3 },
        { name: "Firebase", icon: <SiFirebase />, level: 3 }
      ]
    }
  ];
  return (
    <section id="skills" className="bg-gray-900 py-20">
      <div className="container-section">
        <SectionTitle 
          title="Mis Habilidades" 
          subtitle="Tecnologías y herramientas que utilizo para crear soluciones digitales"
        />
        <div className="space-y-12">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-dark rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-light mb-6 border-b border-gray-700 pb-2">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBadge
                    key={skillIndex}
                    name={skill.name}
                    icon={skill.icon}
                    level={skill.level}
                    size="md"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Gráfica de progreso (opcional) */}
        <div className="mt-16 bg-dark rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-light mb-6">
            Niveles de Experiencia
          </h3>
          
          <div className="space-y-4">
            {[
              { name: "Frontend Development", percentage: 90 },
              { name: "Backend Development", percentage: 80 },
              { name: "Responsive Design", percentage: 95 },
              { name: "Base de datos", percentage: 75 },
              { name: "DevOps", percentage: 65 }
            ].map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                  <span className="text-sm font-medium text-gray-300">{skill.percentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                  <div 
                    className="bg-primary h-2.5 rounded-full" 
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
