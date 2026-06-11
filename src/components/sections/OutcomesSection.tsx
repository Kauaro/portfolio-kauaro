import { ArrowUpRight, Check } from 'lucide-react'
import { businessOutcomes } from '../../data'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'

export function OutcomesSection() {
  return (
    <section className="section outcomes-section" id="solucoes">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Como posso ajudar"
            title="Desenvolvimento e análise voltados a problemas concretos."
            description="O objetivo é entender o processo, construir o necessário e manter a solução coerente com a realidade da operação."
          />
        </Reveal>

        <div className="outcomes-list">
          {businessOutcomes.map((outcome, index) => (
            <Reveal key={outcome.title} delay={(index % 2) * 0.04}>
              <article className="outcome-row">
                <span className="outcome-row__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="outcome-row__check"><Check size={16} /></span>
                <h3>{outcome.title}</h3>
                <p>{outcome.description}</p>
                <ArrowUpRight size={18} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
