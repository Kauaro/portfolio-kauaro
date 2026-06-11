import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Database,
  MessageCircleMore,
  Send,
} from 'lucide-react'
import { whatsappCapabilities } from '../../data'
import { whatsappUrl } from '../../lib/contact'
import { Reveal } from '../Reveal'

export function AutomationSection() {
  return (
    <section className="section automation-section" id="automacoes">
      <div className="container">
        <Reveal>
          <div className="automation-panel">
            <div className="automation-panel__content">
              <span className="eyebrow eyebrow--green">
                <b>04</b>
                <i aria-hidden="true" />
                Automações para WhatsApp
              </span>
              <h2>Pedidos, promoções e fluxos conectados aos seus sistemas.</h2>
              <p>
                Desenvolvo automações com Evolution API, WhatsApp Business, webhooks,
                PostgreSQL e Redis. Os projetos incluem chatbot de pedidos com estado
                persistido e distribuição automática de ofertas de marketplaces.
              </p>

              <div className="automation-benefits">
                {whatsappCapabilities.map((capability) => (
                  <span key={capability}>
                    <CheckCircle2 size={15} />
                    {capability}
                  </span>
                ))}
              </div>

              <a
                className="button button--whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Conversar sobre uma automação
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="automation-visual" aria-label="Exemplo de fluxo de pedido pelo WhatsApp">
              <div className="automation-orbit automation-orbit--one" />
              <div className="automation-orbit automation-orbit--two" />
              <div className="integration-chip integration-chip--api">
                <MessageCircleMore size={15} />
                Evolution API
              </div>
              <div className="integration-chip integration-chip--ai">
                <Database size={15} />
                PostgreSQL + Redis
              </div>

              <div className="phone">
                <div className="phone__speaker" />
                <div className="phone__header">
                  <span><Bot size={17} /></span>
                  <div><strong>Assistente de pedidos</strong><small><i /> online agora</small></div>
                </div>
                <div className="phone__messages">
                  <div className="chat-bubble chat-bubble--bot">
                    Olá! Escolha uma categoria para iniciar seu pedido.
                    <small>19:41</small>
                  </div>
                  <div className="chat-bubble chat-bubble--user">
                    Quero pedir uma pizza grande.
                    <small>19:42</small>
                  </div>
                  <div className="chat-bubble chat-bubble--bot">
                    Pedido iniciado. Agora selecione os sabores e a forma de pagamento.
                    <small>19:42 <Check size={10} /></small>
                  </div>
                  <div className="automation-complete">
                    <CheckCircle2 size={17} />
                    Estado do pedido salvo no PostgreSQL
                  </div>
                </div>
                <div className="phone__input">
                  <span>Mensagem</span>
                  <Send size={15} />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
