import { BriefcaseBusiness, Check, GraduationCap } from 'lucide-react'
import { education, experiences } from '../../data'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'

export function ExperienceSection() {
  return (
    <section className="section experience-section" id="experiencia">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Experiência aplicada"
            title="Desenvolvimento com visão de operação e suporte."
            description="Minha experiência combina construção de software com investigação de sistemas em produção, bancos de dados e integrações."
          />
        </Reveal>

        <div className="experience-layout">
          <div className="experience-list">
            {experiences.map((experience, index) => (
              <Reveal key={`${experience.company}-${experience.role}`} delay={index * 0.06}>
                <article className="experience-card">
                  <div className="experience-card__top">
                    <span className="experience-card__icon"><BriefcaseBusiness size={20} /></span>
                    <span className="experience-card__period">{experience.period}</span>
                  </div>
                  <p className="experience-card__company">{experience.company}</p>
                  <h3>{experience.role}</h3>
                  <span className="experience-card__location">{experience.location}</span>
                  <p className="experience-card__description">{experience.description}</p>
                  <ul>
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}><Check size={14} />{highlight}</li>
                    ))}
                  </ul>
                  <div className="experience-card__tags">
                    {experience.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="education-panel">
            <div className="education-panel__head">
              <span><GraduationCap size={21} /></span>
              <div>
                <small>Formação</small>
                <strong>Base técnica em evolução contínua</strong>
              </div>
            </div>
            <div className="education-list">
              {education.map((item) => (
                <article key={`${item.institution}-${item.title}`}>
                  <span>{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.institution}</p>
                  <small>{item.status}</small>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
