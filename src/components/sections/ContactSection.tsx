import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Terminal,
  Workflow,
} from 'lucide-react'
import { profile } from '../../data'
import { whatsappUrl } from '../../lib/contact'
import { Reveal } from '../Reveal'

export function ContactSection() {
  return (
    <section className="section contact-section" id="contato">
      <div className="contact-section__grid" aria-hidden="true" />
      <div className="contact-section__glow" aria-hidden="true" />
      <div className="container contact-layout">
        <Reveal className="contact-copy">
          <span className="contact-copy__badge">
            <span className="status-dot" />
            {profile.availability}
          </span>
          <h2>Precisa desenvolver, integrar ou automatizar um processo?</h2>
          <p>
            Envie o contexto do projeto e o resultado esperado. Posso avaliar a
            necessidade e indicar um caminho inicial para a implementação.
          </p>
          <div className="contact-copy__actions">
            <a
              className="button button--primary button--large"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Conversar pelo WhatsApp
            </a>
            <a className="button button--secondary button--large" href="#projetos">
              Rever projetos
              <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>

        <Reveal className="contact-card">
          <div className="contact-card__head">
            <div>
              <span>Contato direto</span>
              <strong>{profile.fullName}</strong>
            </div>
            <span className="contact-card__icon"><Terminal size={20} /></span>
          </div>

          <div className="contact-card__links">
            <a href={`mailto:${profile.email}`}>
              <span><Mail size={18} /></span>
              <div><small>E-mail</small><strong>{profile.email}</strong></div>
              <ArrowUpRight size={17} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span><Linkedin size={18} /></span>
              <div><small>LinkedIn</small><strong>/in/kauaro</strong></div>
              <ArrowUpRight size={17} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span><Github size={18} /></span>
              <div><small>GitHub</small><strong>@Kauaro</strong></div>
              <ArrowUpRight size={17} />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <span><MessageCircle size={18} /></span>
              <div><small>WhatsApp</small><strong>{profile.whatsappDisplay}</strong></div>
              <ArrowUpRight size={17} />
            </a>
          </div>

          <p className="contact-card__response">
            <Workflow size={15} />
            {profile.location} • Retorno com direcionamento inicial.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
