import { ArrowUpRight } from 'lucide-react'
import { profile, projects } from '../../data'
import { ProjectCard } from '../ProjectCard'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'

export function ProjectsSection() {
  return (
    <section className="section projects-section" id="projetos">
      <div className="container">
        <Reveal>
          <div className="heading-row">
            <SectionHeading
              index="01"
              eyebrow="Projetos selecionados"
              title="Aplicações construídas do back-end à interface."
              description="Projetos autorais e freelancer apresentados pelas funcionalidades, tecnologias e decisões técnicas envolvidas."
            />
            <a className="section-link" href={profile.github} target="_blank" rel="noreferrer">
              Todos os repositórios
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              className={index === 0 ? 'project-featured-wrap' : undefined}
              delay={(index % 2) * 0.06}
            >
              <ProjectCard project={project} index={index} featured={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
