import { ArrowUpRight, Check, Github, Globe2, LockKeyhole } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { Project } from '../data'

type ProjectCardProps = {
  project: Project
  index: number
  featured?: boolean
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`project-card__media ${
          project.imageFit === 'contain' ? 'project-card__media--contain' : ''
        } ${project.naturalImage ? 'project-card__media--natural' : ''}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
        />
        <div className="project-card__media-shade" />
        <div className="project-card__media-top">
          <span>Case {String(index + 1).padStart(2, '0')}</span>
          <span>{project.category}</span>
        </div>
        <div className="project-card__overlay">
          <div className="project-card__overlay-tags">
            {project.technologies.slice(0, 5).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <div className="project-card__quick-links">
            {project.links.map((link) =>
              link.url ? (
                <a href={link.url} target="_blank" rel="noreferrer" key={link.label}>
                  {link.type === 'github' ? <Github size={15} /> : <Globe2 size={15} />}
                  {link.label}
                </a>
              ) : null,
            )}
          </div>
        </div>
      </div>

      <div className="project-card__content">
        <span className="project-card__category">{project.category}</span>
        <h3>{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__details">
          <div>
            <span className="detail-label">Principais funcionalidades</span>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>
                  <Check size={14} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="project-card__challenge">
            <span className="detail-label">Desafio</span>
            <p>{project.challenge}</p>
          </div>
        </div>

        <div className="project-card__footer">
          <div className="project-card__technologies" aria-label="Tecnologias utilizadas">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <div className="project-card__links">
            {project.links.map((link) =>
              link.url ? (
                <a href={link.url} target="_blank" rel="noreferrer" key={link.label}>
                  {link.type === 'github' ? <Github size={15} /> : <Globe2 size={15} />}
                  {link.label}
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="project-card__link-disabled" key={link.label}>
                  <LockKeyhole size={14} />
                  {link.label}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
