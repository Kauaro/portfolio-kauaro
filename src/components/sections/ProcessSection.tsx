import { ArrowRight } from 'lucide-react'
import { deliverySteps } from '../../data'
import { Reveal } from '../Reveal'

export function ProcessSection() {
  return (
    <section className="section process-section">
      <div className="container process-layout">
        <Reveal className="process-copy">
          <span className="eyebrow">
            <b>07</b>
            <i aria-hidden="true" />
            Processo de trabalho
          </span>
          <h2>Escopo claro e comunicação durante o desenvolvimento.</h2>
          <p>
            Organizo o projeto em etapas objetivas para validar requisitos, reduzir
            retrabalho e manter o acompanhamento da evolução da solução.
          </p>
          <a className="section-link" href="#contato">
            Conversar sobre um projeto
            <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="process-list">
          {deliverySteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.05}>
              <article className="process-step">
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
