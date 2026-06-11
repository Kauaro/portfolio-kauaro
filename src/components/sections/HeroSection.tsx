import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Github,
  Linkedin,
  MessageCircle,
  SearchCheck,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  capabilityMetrics,
  heroSignals,
  operationalBars,
  profile,
  serviceHighlights,
} from '../../data'
import { whatsappUrl } from '../../lib/contact'

export function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero__mesh" aria-hidden="true" />
        <div className="hero__orb hero__orb--blue" aria-hidden="true" />
        <div className="hero__orb hero__orb--violet" aria-hidden="true" />

        <div className="container hero__layout">
          <motion.div
            className="hero__content"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__availability">
              <span className="status-dot" />
              {profile.availability}
            </div>
            <p className="hero__name">{profile.fullName}</p>
            <h1>
              Desenvolvedor
              <span>Full Stack</span>
            </h1>
            <p className="hero__headline">
              Desenvolvimento com C#/.NET, Java Spring Boot, React, SQL e automações.
            </p>
            <p className="hero__description">
              Atuo na análise de sistemas de varejo e no desenvolvimento de APIs,
              aplicações web e integrações. Minha experiência conecta código, banco de
              dados e investigação de problemas reais de operação.
            </p>

            <div className="hero__actions">
              <a
                className="button button--primary"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Solicitar orçamento
                <ArrowUpRight size={17} />
              </a>
              <a className="button button--secondary" href="#projetos">
                Ver projetos
                <ArrowDown size={17} />
              </a>
              <a
                className="button button--icon"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir GitHub"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                className="button button--icon"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir LinkedIn"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="hero__signals" aria-label="Principais tecnologias">
              {heroSignals.map((signal) => {
                const Icon = signal.icon
                return (
                  <span key={signal.label}>
                    <Icon size={14} />
                    {signal.label}
                  </span>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            className="hero-showcase"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, x: 32 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Painel visual da atuação técnica"
          >
            <div className="showcase-glow" aria-hidden="true" />
            <div className="product-window">
              <div className="product-window__bar">
                <div className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span>system.analysis.workspace</span>
                <span className="live-pill"><i /> Em análise</span>
              </div>

              <div className="product-window__body">
                <div className="product-window__intro">
                  <div>
                    <span>Experiência aplicada</span>
                    <strong>Desenvolvimento e operação</strong>
                  </div>
                  <div className="product-window__period">Visão técnica</div>
                </div>

                <div className="product-metrics">
                  <div>
                    <span>Back-end</span>
                    <strong>.NET / Java</strong>
                    <small>APIs e regras de negócio</small>
                  </div>
                  <div>
                    <span>Dados</span>
                    <strong>SQL</strong>
                    <small>consulta e persistência</small>
                  </div>
                  <div>
                    <span>Operação</span>
                    <strong>Varejo</strong>
                    <small>sistemas críticos</small>
                  </div>
                </div>

                <div className="product-insights">
                  <div className="product-chart">
                    <div className="product-chart__header">
                      <div>
                        <span>Investigação técnica</span>
                        <strong>Sinais analisados</strong>
                      </div>
                      <span className="chart-badge">SQL • XML • Logs</span>
                    </div>
                    <div className="chart-bars" aria-hidden="true">
                      {operationalBars.map((item, index) => (
                        <motion.i
                          key={index}
                          initial={reduceMotion ? false : { height: 0 }}
                          animate={reduceMotion ? undefined : { height: `${item.height}%` }}
                          transition={{ duration: 0.7, delay: 0.5 + index * 0.04 }}
                        />
                      ))}
                    </div>
                    <div className="chart-labels">
                      <span>Incidente</span>
                      <span>Causa identificada</span>
                    </div>
                  </div>

                  <div className="product-flow">
                    <span>Fluxo de análise</span>
                    <div className="flow-item">
                      <span><MessageCircle size={14} /></span>
                      <div><strong>Incidente</strong><small>Sistema / cliente</small></div>
                      <CheckCircle2 size={14} />
                    </div>
                    <i />
                    <div className="flow-item">
                      <span><Database size={14} /></span>
                      <div><strong>Investigação</strong><small>SQL, XML e logs</small></div>
                      <CheckCircle2 size={14} />
                    </div>
                    <i />
                    <div className="flow-item">
                      <span><SearchCheck size={14} /></span>
                      <div><strong>Validação</strong><small>Causa raiz / correção</small></div>
                      <CheckCircle2 size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="floating-status floating-status--top"
              animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span><SearchCheck size={15} /></span>
              <div><strong>Correção validada</strong><small>Com desenvolvimento</small></div>
              <CheckCircle2 size={16} />
            </motion.div>

            <motion.div
              className="floating-status floating-status--bottom"
              animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <span><Code2 size={15} /></span>
              <div><strong>Integração acompanhada</strong><small>Operação monitorada</small></div>
              <span className="pulse-ring" />
            </motion.div>
          </motion.div>
        </div>

        <div className="container capability-strip">
          {capabilityMetrics.map((metric) => (
            <div key={metric.value}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="expertise-strip" aria-label="Abordagem de trabalho">
        <div className="container expertise-strip__inner">
          <span>Desenvolvimento conectado ao contexto real da operação</span>
          <div>
            {serviceHighlights.map((item) => {
              const Icon = item.icon
              return (
                <span key={item.title}>
                  <Icon size={15} />
                  {item.title}
                </span>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
