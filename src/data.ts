import {
  AppWindow,
  Bot,
  Braces,
  ChartNoAxesCombined,
  CloudCog,
  Code2,
  Database,
  GitBranch,
  Layers3,
  LayoutDashboard,
  MonitorSmartphone,
  Network,
  PanelsTopLeft,
  PlugZap,
  Rocket,
  SearchCheck,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type ProjectLink = {
  label: string
  url?: string
  type: 'github' | 'live'
}

export type Project = {
  title: string
  category: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageFit?: 'cover' | 'contain'
  naturalImage?: boolean
  description: string
  technologies: string[]
  features: string[]
  challenge: string
  links: ProjectLink[]
}

export type Service = {
  title: string
  description: string
  benefit: string
  icon: LucideIcon
}

export type TechGroup = {
  title: string
  description: string
  items: string[]
  icon: LucideIcon
}

export type Experience = {
  period: string
  role: string
  company: string
  location: string
  description: string
  highlights: string[]
  technologies: string[]
}

export const profile = {
  name: 'Kauã Rodrigues',
  fullName: 'Kauã Rodrigues de Oliveira',
  role: 'Desenvolvedor Full Stack',
  headline: 'C#/.NET • Java Spring Boot • React • SQL • Docker • Automação',
  email: 'kaua11032008@gmail.com',
  github: 'https://github.com/Kauaro',
  linkedin: 'https://www.linkedin.com/in/kauaro',
  whatsapp: '5511988642215',
  whatsappDisplay: '(11) 98864-2215',
  location: 'Barueri, São Paulo',
  availability: 'Aberto a oportunidades CLT, PJ e Freelancer',
}

export const navigation = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Tecnologias', href: '#tecnologias' },
]

export const projects: Project[] = [
  {
    title: 'Sistema Administrativo para Clínica de Fisioterapia',
    category: 'Healthtech • Gestão',
    image: '/images/clinica-fisioterapia.png',
    imageAlt: 'Visão geral do sistema administrativo para clínica de fisioterapia',
    imageWidth: 1907,
    imageHeight: 986,
    naturalImage: true,
    description:
      'Sistema para organizar pacientes, agenda, prontuários, sessões, horários e informações financeiras da clínica em uma única plataforma.',
    technologies: ['React', 'TypeScript', '.NET', 'APIs REST', 'SQL Server'],
    features: [
      'Agenda mensal e gestão de atendimentos',
      'Prontuários e acompanhamento de pacientes',
      'Indicadores clínicos, operacionais e financeiros',
    ],
    challenge:
      'Centralização de diferentes jornadas da clínica em uma interface objetiva, com visão rápida da agenda e acesso organizado às informações dos pacientes.',
    links: [
      { label: 'Repositório bloqueado', type: 'github' },
      { label: 'Aplicação privada', type: 'live' },
    ],
  },
  {
    title: 'SLAProjectHub',
    category: 'Gestão • Plataforma Web',
    image: '/images/sla-project-hub.png',
    imageAlt: 'Tela de login da plataforma SLAProjectHub',
    imageWidth: 1880,
    imageHeight: 985,
    imageFit: 'contain',
    naturalImage: true,
    description:
      'Plataforma para gestão de projetos, usuários, avaliações e fluxos acadêmicos, com painéis específicos para diferentes perfis de acesso.',
    technologies: ['C#', '.NET', 'React', 'JavaScript', 'SQL Server', 'SQLite', 'Docker Compose'],
    features: [
      'Gestão completa de projetos e usuários',
      'Perfis de acesso e rotas protegidas',
      'Avaliações e acompanhamento centralizado',
    ],
    challenge:
      'Modelagem de diferentes perfis e permissões, separação dos casos de uso por domínio e padronização das respostas e validações da API.',
    links: [
      { label: 'Ver aplicação', url: 'https://vite-project-eta-seven.vercel.app', type: 'live' },
      { label: 'Front-end', url: 'https://github.com/Kauaro/GestaoSLA-TCC---WebSite', type: 'github' },
      { label: 'Back-end', url: 'https://github.com/Kauaro/GestaoSLA-TCC---BackEnd', type: 'github' },
    ],
  },
  {
    title: 'BotPromo',
    category: 'Automação • WhatsApp',
    image: '/images/bot-promocoes.png',
    imageAlt: 'Oferta enviada automaticamente pelo BotPromo no WhatsApp',
    imageWidth: 491,
    imageHeight: 372,
    naturalImage: true,
    description:
      'Plataforma de monitoramento e distribuição automática de ofertas para grupos de WhatsApp, integrada a diferentes marketplaces.',
    technologies: ['C#', '.NET', 'PostgreSQL', 'APIs REST', 'Docker', 'Evolution API'],
    features: [
      'Integração com Amazon, Mercado Livre, Shopee, AliExpress e KaBuM',
      'Classificação e padronização das ofertas',
      'Distribuição automática pelo WhatsApp',
    ],
    challenge:
      'Processamento de diferentes fontes e formatos de produtos para gerar mensagens consistentes, com preço, desconto, imagem e link de compra.',
    links: [
      { label: 'Repositório bloqueado', type: 'github' },
    ],
  },
  {
    title: 'MinhasFinanças',
    category: 'Fintech • Sistema Full Stack',
    image: '/images/minhas-financas.jpg',
    imageAlt: 'Dashboard real da aplicação MinhasFinanças',
    imageWidth: 1875,
    imageHeight: 971,
    imageFit: 'contain',
    naturalImage: true,
    description:
      'Plataforma de gestão financeira pessoal para centralizar receitas, despesas, investimentos e movimentações em uma experiência clara e segura.',
    technologies: ['React', 'TypeScript', 'ASP.NET Core', 'Entity Framework', 'MySQL', 'JWT', 'Docker'],
    features: [
      'Dashboard com indicadores financeiros',
      'Gestão de ganhos, gastos e investimentos',
      'Autenticação e rotas protegidas',
    ],
    challenge:
      'Estruturação de uma API em camadas, regras de domínio financeiro e sincronização segura dos dados entre interface, autenticação e persistência.',
    links: [
      { label: 'Ver aplicação', url: 'https://gestao-financeira-liart.vercel.app', type: 'live' },
      { label: 'Front-end', url: 'https://github.com/Kauaro/GestaoFinanceira', type: 'github' },
      { label: 'API', url: 'https://github.com/Kauaro/APIGestaoFinanceira', type: 'github' },
    ],
  },
  {
    title: 'Site Institucional da Nexity Consult',
    category: 'Landing Page • Consultoria',
    image: '/images/nexity-consult.png',
    imageAlt: 'Página inicial do site institucional da Nexity Consult',
    imageWidth: 1440,
    imageHeight: 1000,
    imageFit: 'contain',
    naturalImage: true,
    description:
      'Site institucional desenvolvido para apresentar a proposta da Nexity Consult, comunicar serviços e transformar visitantes em oportunidades comerciais.',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS3', 'Design Responsivo'],
    features: [
      'Hero orientado à conversão',
      'Seções de serviços, benefícios e processo',
      'Depoimentos, FAQ e chamadas para contato',
    ],
    challenge:
      'Organização de uma oferta ampla em uma jornada visual clara, responsiva e comercial, com hierarquia de conteúdo e CTAs distribuídos pela página.',
    links: [
      { label: 'Ver site', url: 'https://nexityconsult.vercel.app/', type: 'live' },
      { label: 'Repositório bloqueado', type: 'github' },
    ],
  },
]

export const experiences: Experience[] = [
  {
    period: 'Abr 2026 — atual',
    role: 'System Support Analyst',
    company: 'Visual Mix Tecnologia para o Varejo',
    location: 'Barueri/SP • Presencial',
    description:
      'Atuação na investigação de problemas em sistemas de varejo e no suporte a operações críticas de clientes corporativos.',
    highlights: [
      'Análise de incidentes, logs e regras de negócio',
      'Consultas e validações em SQL Server, PostgreSQL e Oracle',
      'Análise de XMLs NF-e e NFC-e',
      'Acompanhamento e validação de correções com desenvolvimento',
    ],
    technologies: ['SQL', 'XML fiscal', 'ERP', 'Integrações', 'Análise de causa raiz'],
  },
  {
    period: 'Nov 2025 — atual',
    role: 'Desenvolvedor Backend Freelancer',
    company: 'Projetos independentes',
    location: 'Barueri/SP • Remoto',
    description:
      'Desenvolvimento de APIs, sistemas web e automações conectadas ao WhatsApp para necessidades reais de operação.',
    highlights: [
      'Chatbot de pedidos com máquina de estados persistida',
      'Integração com Evolution API e WhatsApp Business',
      'Persistência em PostgreSQL e uso de Redis',
      'Infraestrutura com Docker e Docker Compose',
    ],
    technologies: ['C#/.NET', 'Python/Flask', 'PostgreSQL', 'Redis', 'Docker'],
  },
]

export const education = [
  {
    period: '2026 — 2028',
    title: 'Análise e Desenvolvimento de Sistemas',
    institution: 'Universidade Paulista — UNIP',
    status: 'Em andamento',
  },
  {
    period: '2023 — 2025',
    title: 'Técnico em Tecnologia da Informação',
    institution: 'FIEB — Fundação Instituto de Educação de Barueri',
    status: 'Concluído',
  },
]

export const services: Service[] = [
  {
    title: 'Sistemas Web',
    description: 'Plataformas para centralizar processos, dados e rotinas da operação.',
    benefit: 'Mais organização e controle',
    icon: PanelsTopLeft,
  },
  {
    title: 'APIs e Back-end',
    description: 'APIs REST e serviços com regras de negócio, autenticação e persistência.',
    benefit: 'Base técnica para integrações',
    icon: Braces,
  },
  {
    title: 'Dashboards Administrativos',
    description: 'Painéis para acompanhar dados e administrar atividades do sistema.',
    benefit: 'Informação acessível',
    icon: LayoutDashboard,
  },
  {
    title: 'Integrações entre Sistemas',
    description: 'Conexão entre APIs, bancos, webhooks e plataformas existentes.',
    benefit: 'Menos trabalho duplicado',
    icon: PlugZap,
  },
  {
    title: 'Landing Pages',
    description: 'Páginas responsivas para apresentar serviços e gerar contatos.',
    benefit: 'Presença digital profissional',
    icon: AppWindow,
  },
  {
    title: 'Automações Empresariais',
    description: 'Fluxos para reduzir tarefas manuais e padronizar rotinas.',
    benefit: 'Mais eficiência operacional',
    icon: Workflow,
  },
  {
    title: 'Bots para WhatsApp',
    description: 'Fluxos de atendimento, pedidos, promoções e notificações.',
    benefit: 'Comunicação automatizada',
    icon: Bot,
  },
  {
    title: 'Dados e Análise Técnica',
    description: 'Consultas SQL, investigação de inconsistências e apoio em integrações.',
    benefit: 'Problemas diagnosticados com contexto',
    icon: SearchCheck,
  },
]

export const techGroups: TechGroup[] = [
  {
    title: 'Back-end',
    description: 'Foco principal no desenvolvimento de APIs e regras de negócio.',
    icon: Code2,
    items: ['C#', '.NET', 'ASP.NET Core', 'Java', 'Spring Boot', 'Python', 'Flask'],
  },
  {
    title: 'Front-end',
    description: 'Interfaces utilizadas nos sistemas e landing pages dos projetos.',
    icon: MonitorSmartphone,
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    title: 'Bancos de Dados',
    description: 'Uso profissional, acadêmico e em projetos autorais.',
    icon: Database,
    items: ['SQL Server', 'PostgreSQL', 'Oracle', 'MySQL', 'SQLite', 'MongoDB', 'Redis'],
  },
  {
    title: 'DevOps e Cloud',
    description: 'Ambientes, versionamento e publicação de aplicações.',
    icon: CloudCog,
    items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'Linux', 'AWS', 'Azure'],
  },
  {
    title: 'Integrações e Operação',
    description: 'Tecnologias presentes no trabalho e nas automações desenvolvidas.',
    icon: Network,
    items: ['APIs REST', 'Webhooks', 'Evolution API', 'WhatsApp Business', 'XML NF-e/NFC-e', 'ERP'],
  },
  {
    title: 'Práticas de Código',
    description: 'Princípios aplicados para organizar e manter as soluções.',
    icon: Layers3,
    items: ['SOLID', 'Clean Code', 'Repository Pattern', 'Dependency Injection', 'JWT'],
  },
]

export const whatsappCapabilities = [
  'Chatbots de pedidos',
  'Automação de promoções',
  'Evolution API',
  'WhatsApp Business',
  'Webhooks e APIs REST',
  'Máquina de estados',
  'PostgreSQL e Redis',
  'Docker Compose',
  'Integração com marketplaces',
]

export const businessOutcomes = [
  {
    title: 'Criar sistemas internos',
    description: 'Ferramentas alinhadas ao processo real da equipe e da operação.',
  },
  {
    title: 'Desenvolver APIs',
    description: 'Serviços para conectar interfaces, bancos e plataformas.',
  },
  {
    title: 'Reduzir tarefas manuais',
    description: 'Automação de rotinas repetitivas para diminuir tempo e erros.',
  },
  {
    title: 'Integrar plataformas',
    description: 'Dados sincronizados entre sistemas, APIs e canais existentes.',
  },
  {
    title: 'Criar dashboards',
    description: 'Indicadores e controles centralizados para a operação.',
  },
  {
    title: 'Automatizar o WhatsApp',
    description: 'Pedidos, promoções e notificações conectados aos sistemas.',
  },
  {
    title: 'Investigar inconsistências',
    description: 'Análise de SQL, logs, XMLs e regras para encontrar a causa do problema.',
  },
  {
    title: 'Construir presença digital',
    description: 'Sites e landing pages responsivos para apresentar serviços.',
  },
]

export const deliverySteps = [
  {
    number: '01',
    title: 'Entendimento',
    description: 'Levantamento do problema, processo atual e resultado esperado.',
  },
  {
    number: '02',
    title: 'Definição',
    description: 'Organização do escopo, tecnologias e etapas da solução.',
  },
  {
    number: '03',
    title: 'Desenvolvimento',
    description: 'Construção incremental com validações durante o projeto.',
  },
  {
    number: '04',
    title: 'Entrega',
    description: 'Publicação, documentação do necessário e acompanhamento inicial.',
  },
]

export const heroSignals = [
  { label: 'C# / .NET', icon: Braces },
  { label: 'Java / Spring', icon: Code2 },
  { label: 'React / TypeScript', icon: MonitorSmartphone },
  { label: 'SQL & Integrações', icon: Database },
]

export const capabilityMetrics = [
  { value: 'Visual Mix', label: 'Sistemas e operações de varejo' },
  { value: 'Freelancer', label: 'APIs, sistemas e automações' },
  { value: 'ADS • UNIP', label: 'Formação em andamento' },
  { value: 'Barueri/SP', label: 'Presencial • Remoto • Híbrido' },
]

export const operationalBars = [
  { height: 35 },
  { height: 52 },
  { height: 43 },
  { height: 68 },
  { height: 58 },
  { height: 78 },
  { height: 65 },
  { height: 88 },
  { height: 76 },
  { height: 94 },
]

export const serviceHighlights = [
  { title: 'Análise', icon: ChartNoAxesCombined },
  { title: 'Desenvolvimento', icon: GitBranch },
  { title: 'Entrega', icon: Rocket },
]
