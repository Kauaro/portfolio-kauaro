import { Check } from 'lucide-react'
import { services } from '../../data'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'

export function ServicesSection() {
  return (
    <section className="section services-section" id="servicos">
      <div className="container">
        <Reveal>
          <div className="heading-row heading-row--top">
            <SectionHeading
              index="03"
              eyebrow="Serviços"
              title="Soluções alinhadas às habilidades que aplico na prática."
              description="Atuação em desenvolvimento web, back-end, dados, integrações e automações, com escopo definido conforme a necessidade do projeto."
            />
            <div className="section-note">
              <span className="status-dot" />
              Projetos sob medida
            </div>
          </div>
        </Reveal>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={(index % 4) * 0.04}>
                <article className="service-card">
                  <div className="service-card__top">
                    <span className="service-card__icon"><Icon size={20} /></span>
                    <span className="service-card__number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-card__benefit">
                    <Check size={13} />
                    {service.benefit}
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
