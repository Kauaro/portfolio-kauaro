import { techGroups } from '../../data'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'

export function TechSection() {
  return (
    <section className="section tech-section" id="tecnologias">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Tecnologias"
            title="Stack utilizada no trabalho, em projetos e na formação."
            description="As tecnologias estão organizadas pelo contexto em que são aplicadas: experiência profissional, projetos e estudos."
            align="center"
          />
        </Reveal>

        <div className="tech-grid">
          {techGroups.map((group, index) => {
            const Icon = group.icon
            return (
              <Reveal key={group.title} delay={(index % 3) * 0.05}>
                <article className="tech-card">
                  <div className="tech-card__head">
                    <span><Icon size={20} /></span>
                    <small>{String(index + 1).padStart(2, '0')}</small>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="tech-card__items">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
