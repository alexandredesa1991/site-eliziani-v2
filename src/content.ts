/**
 * Conteúdo central do site — Dra. Eliziani de Andrade Ferreira de Sá (CRN 26103271).
 * Todos os textos, contatos, serviços e fotos vivem neste único arquivo.
 */

export const professional = {
  fullName: 'Dra. Eliziani de Andrade Ferreira de Sá',
  shortName: 'Eliziani Andrade',
  wordmark: 'ELIZIANI ANDRADE',
  initials: 'EA',
  role: 'Nutricionista · Pós-graduada em Nutrição Estética, Esportiva & Saúde da Mulher',
  crn: 'CRN 26103271',
  city: 'Nova Venécia - ES',
  address: 'R. Guaracy, 135 — Beira Rio, Nova Venécia - ES, 29830-000',
  addressReference: 'Studio Ariadine Ribeiro, próximo ao Cidade Hotel',
  mapsUrl: 'https://maps.app.goo.gl/c7UwNzzox8orm9gu9',
  scheduleNote: 'Atendimento mediante agendamento prévio',
  whatsappNumber: '5527997757163',
  whatsappDisplay: '(27) 99775-7163',
  instagram: '@nutrilizi_',
  instagramUrl: 'https://instagram.com/nutrilizi_',
  floatingMessage:
    'Olá! Vim pelo site da Dra. Eliziani de Andrade Ferreira de Sá e gostaria de consultar informações e disponibilidade de agendamento.',
} as const;

export const seoGuides = [
  {label: 'Nutricionista em Nova Venécia - ES', href: '/nutricionista-nova-venecia/'},
  {label: 'Suporte Nutricional: Tirzepatida & Semaglutida', href: '/suporte-nutricional-tirzepatida-semaglutida/'},
  {label: 'Nutrição na Menopausa & Saúde da Mulher', href: '/nutricao-menopausa-saude-da-mulher/'},
  {label: 'Acompanhamento Gestacional', href: '/acompanhamento-gestacional/'},
  {label: 'Nutricionista Online (Teleconsulta)', href: '/nutricionista-online-es/'},
] as const;

export const navLinks = [
  {label: 'Na prática', href: '#galeria'},
  {label: 'Serviços', href: '#servicos'},
  {label: 'Jornada', href: '#jornada'},
  {label: 'Modalidades', href: '#modalidades'},
  {label: 'Sobre', href: '#sobre'},
  {label: 'Dúvidas', href: '#faq'},
] as const;

export const hero = {
  eyebrow: 'Presencial em Nova Venécia - ES · Online',
  headlineBefore: 'Nutrição individualizada, feita para a sua ',
  headlineSerif: 'rotina',
  headlineAfter: ' real.',
  subtitle:
    'Acompanhamento nutricional baseado em ciência, pensado para os seus horários, sua fase de vida e seus objetivos.',
  primaryCta: 'Agendar minha consulta',
  secondaryCta: 'Ver como funciona',
  portrait: {
    src: './media/foto-hero.jpg',
    alt: 'Retrato profissional da nutricionista Dra. Eliziani de Andrade Ferreira de Sá em estúdio',
    captionTitle: 'Nutrição Estética, Esportiva & Saúde da Mulher',
    captionBody: 'Escuta ativa, ciência atualizada e plano possível no dia a dia.',
  },
  telemetry: [
    {label: 'Registro Ativo', value: 'CRN 26103271'},
    {label: 'Formatos', value: 'Presencial & Online'},
    {label: 'Agenda', value: 'Horário marcado'},
  ],
} as const;

export interface GalleryFrame {
  tag: string;
  title: string;
  body: string;
  image: string;
  alt: string;
}

export const galleryIntro = {
  eyebrow: 'Na prática',
  headingBefore: 'Olhar técnico, ',
  headingSerif: 'acolhimento',
  headingAfter: ' e nutrição aplicada à vida real.',
} as const;

export const galleryFrames: readonly GalleryFrame[] = [
  {
    tag: 'Avaliação & Medidas',
    title: 'Diagnóstico preciso',
    body: 'Avaliação antropométrica completa com fita métrica e análise da composição corporal para definir seu ponto de partida.',
    image: './media/reel-avaliacao.webp',
    alt: 'Dra. Eliziani Andrade realizando avaliação antropométrica com fita métrica',
  },
  {
    tag: 'Plano Sob Medida',
    title: 'Escuta sem julgamentos',
    body: 'Cardápios estruturados para a sua rotina — consultas individuais, infantis, 60+, casal e família.',
    image: './media/reel-consulta.webp',
    alt: 'Dra. Eliziani Andrade estruturando plano nutricional personalizado no tablet',
  },
  {
    tag: 'App WebDiet',
    title: 'Tudo na palma da mão',
    body: 'Refeições, lista de substituições, lista de compras e acompanhamento da antropometria direto no celular.',
    image: './media/reel-webdiet.webp',
    alt: 'Dra. Eliziani Andrade apresentando ficha de Antropometria Geral no aplicativo WebDiet',
  },
  {
    tag: 'Performance & Rotina',
    title: 'Energia & estilo de vida',
    body: 'Nutrição estética, esportiva e saúde da mulher alinhadas ao seu treino, disposição e composição corporal.',
    image: './media/reel-esportiva.webp',
    alt: 'Dra. Eliziani Andrade em ensaio voltado à nutrição esportiva e estilo de vida ativo',
  },
  {
    tag: 'Base Científica',
    title: 'Ciência em todas as fases',
    body: 'Conduta atualizada da infância à longevidade 60+, passando por gestação, menopausa e protocolos clínicos.',
    image: './media/reel-sobre.webp',
    alt: 'Dra. Eliziani Andrade segurando livro de Nutrição da gestação ao envelhecimento',
  },
  {
    tag: 'Nova Venécia & Online',
    title: 'Cuidado possível no dia a dia',
    body: 'Presencial no Studio Ariadine Ribeiro em Nova Venécia - ES ou por teleconsulta regulamentada pelo CFN.',
    image: './media/reel-hero.webp',
    alt: 'Retrato editorial da Dra. Eliziani Andrade sorrindo em estúdio',
  },
] as const;

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  items: readonly string[];
  modalGoal: string;
  ctaLabel: string;
}

export const servicesHeader = {
  eyebrow: 'Serviços & Protocolos',
  headingBefore: 'O acompanhamento ideal para o seu ',
  headingSerif: 'momento',
  headingAfter: '.',
  subtitle: 'Atendimentos presenciais em Nova Venécia - ES e online, mediante agendamento prévio.',
} as const;

export const services: readonly ServicePillar[] = [
  {
    id: 'avaliacao-nutricional',
    number: '01',
    title: 'Avaliação Nutricional',
    subtitle: 'Composição corporal e diagnóstico inicial',
    description:
      'Análise da composição corporal, rotina alimentar e metas para definir seu ponto de partida com precisão.',
    items: [
      'Avaliação antropométrica completa',
      'Mapeamento de hábitos, rotina e exames',
    ],
    modalGoal: 'Avaliação Nutricional',
    ctaLabel: 'Agendar Avaliação',
  },
  {
    id: 'consulta-nutricional',
    number: '02',
    title: 'Consulta Nutricional',
    subtitle: 'Individual · Infantil · 60+ · Casal · Família',
    description:
      'Plano alimentar sob medida para cada fase da vida — da infância à longevidade 60+, ou para toda a casa.',
    items: [
      'Individual (emagrecimento, clínica, estética e esportiva)',
      'Infantil e Pessoas 60+ (cuidado adaptado a cada fase)',
      'Casal e Família (rotina prática para o dia a dia da casa)',
    ],
    modalGoal: 'Consulta Nutricional (Individual, Infantil, 60+, Casal ou Família)',
    ctaLabel: 'Agendar Consulta',
  },
  {
    id: 'planos-trimestrais',
    number: '03',
    title: 'Planos Trimestrais',
    subtitle: 'Trimestral Individual · Trimestral Casal',
    description:
      'Acompanhamento contínuo por 3 meses para manter constância, evolução sustentável e ajustes progressivos.',
    items: [
      'Opção Trimestral Individual ou Trimestral Casal',
      'Evolução monitorada e ajustes ao longo dos 3 meses',
    ],
    modalGoal: 'Plano Trimestral (Individual ou Casal)',
    ctaLabel: 'Conhecer Planos',
  },
  {
    id: 'protocolos-tirzepatida-semaglutida-menopausa',
    number: '04',
    title: 'Protocolos: Tirzepatida, Semaglutida & Menopausa',
    subtitle: 'Suporte nutricional especializado',
    description:
      'Conduta direcionada para fases e tratamentos que pedem cuidado técnico redobrado com saúde e massa muscular.',
    items: [
      'Tirzepatida e Semaglutida: suporte nutricional complementar ao acompanhamento médico (preservação de massa magra e manejo de sintomas)',
      'Protocolo Menopausa: estratégias para saúde hormonal feminina, energia e composição corporal',
    ],
    modalGoal: 'Protocolo Tirzepatida / Semaglutida ou Menopausa',
    ctaLabel: 'Saber sobre Protocolos',
  },
  {
    id: 'acompanhamento-gestacional',
    number: '05',
    title: 'Acompanhamento Gestacional',
    subtitle: 'Cuidado nutricional trimestre a trimestre',
    description:
      'Apoio completo para a saúde da mãe, alívio de sintomas comuns e desenvolvimento saudável do bebê.',
    items: [
      'Adequação de nutrientes e ganho de peso saudável em cada trimestre',
      'Manejo alimentar de enjoos, azia, inchaço e exames gestacionais',
    ],
    modalGoal: 'Acompanhamento Gestacional',
    ctaLabel: 'Agendar Acompanhamento',
  },
] as const;

export interface JourneyStep {
  code: string;
  tag: string;
  title: string;
  body: string;
  detail: string;
}

export const journey = {
  eyebrow: 'Como funciona',
  headingBefore: 'Quatro passos claros do ',
  headingSerif: 'primeiro',
  headingAfter: ' contato ao dia a dia.',
  steps: [
    {
      code: 'ETAPA 01',
      tag: 'Primeiro encontro',
      title: 'Escuta & Avaliação',
      body: 'Entendemos sua rotina, preferências, histórico e exames, além da avaliação física em consultório ou guiada no online.',
      detail: 'Sem julgamentos · Foco na sua realidade',
    },
    {
      code: 'ETAPA 02',
      tag: 'Construção conjunta',
      title: 'Plano Possível',
      body: 'Montamos juntos um cardápio compatível com seus horários, seu paladar, seu orçamento e a fase de vida que você está vivendo.',
      detail: 'Comida de verdade · Zero terrorismo nutricional',
    },
    {
      code: 'ETAPA 03',
      tag: 'Incluso no atendimento',
      title: 'Acesso ao WebDiet',
      body: 'Você recebe seu plano organizado no celular, com refeições, lista de substituições, lista de compras automática e metas.',
      detail: 'Sem folhas perdidas · Tudo no aplicativo',
    },
    {
      code: 'ETAPA 04',
      tag: 'Constância sustentável',
      title: 'Evolução Contínua',
      body: 'Acompanhamento estruturado e retornos com valor diferenciado para ajustar o plano à medida que seu corpo e sua rotina evoluem.',
      detail: 'Ajustes progressivos · Resultados duradouros',
    },
  ] as readonly JourneyStep[],
} as const;

export const webDietSpotlight = {
  eyebrow: 'Incluso no atendimento',
  title: 'Seu plano sempre à mão no aplicativo WebDiet',
  description:
    'Sem folhas perdidas na bolsa: você acessa cardápio, substituições e registros de evolução direto no celular.',
  features: [
    'Refeições e horários organizados no app',
    'Lista de substituições e lista de compras automática',
    'Registro de evolução, metas e materiais de apoio',
  ],
  image: './media/foto-webdiet.jpg',
  alt: 'Dra. Eliziani Andrade segurando tablet com ficha de Antropometria Geral no WebDiet',
} as const;

export const modalities = {
  eyebrow: 'Formatos de atendimento',
  headingBefore: 'Presencial ou Online — ',
  headingSerif: 'você',
  headingAfter: ' escolhe.',
  subtitle: 'Atendimentos realizados exclusivamente mediante agendamento prévio.',
  cards: [
    {
      id: 'presencial',
      eyebrow: 'Consultório',
      title: 'Atendimento Presencial',
      subtitle: 'Em Nova Venécia - ES',
      description:
        'Atendimento com avaliação antropométrica completa em ambiente acolhedor e privativo no Studio Ariadine Ribeiro.',
      benefits: [
        'Avaliação física detalhada em consultório',
        'Plano alimentar entregue no app WebDiet',
        'R. Guaracy, 135 — Beira Rio (próximo ao Cidade Hotel)',
      ],
      modalModality: 'Presencial',
      ctaLabel: 'Agendar Presencial',
      showMapsLink: true,
    },
    {
      id: 'online',
      eyebrow: 'Teleconsulta',
      title: 'Atendimento Online',
      subtitle: 'Por videochamada · Regulamentado pelo CFN',
      description:
        'A mesma dedicação clínica do presencial, no conforto da sua casa ou trabalho, de qualquer cidade.',
      benefits: [
        'Videochamada individual com envio digital de exames',
        'Guia simples para acompanhamento de medidas em casa',
        'Acesso completo ao app WebDiet',
      ],
      modalModality: 'Online (Teleconsulta)',
      ctaLabel: 'Agendar Online',
      showMapsLink: false,
    },
  ] as const,
} as const;

export const about = {
  eyebrow: 'Sobre a nutricionista',
  headingBefore: 'Ciência atualizada e nutrição ',
  headingSerif: 'possível',
  headingAfter: ' na vida real.',
  quote:
    '“Cuidar da alimentação não precisa ser sinônimo de restrição extrema. Meu papel é transformar ciência em escolhas leves e sustentáveis para a sua rotina.”',
  paragraphs: [
    'Sou Dra. Eliziani de Andrade Ferreira de Sá (CRN 26103271), nutricionista graduada pela Multivix e pós-graduada em Nutrição Estética, Esportiva e Saúde da Mulher.',
    'Atendo pessoas de todas as fases — da infância à longevidade 60+, gestantes, casais, famílias e protocolos específicos — sempre com escuta sem julgamentos e plano pensado para a sua realidade.',
  ],
  credentials: [
    {label: 'Graduação', value: 'Nutrição — Multivix'},
    {label: 'Especialização', value: 'Nutrição Estética, Esportiva & Saúde da Mulher'},
    {label: 'Conselho', value: 'Registro Ativo — CRN 26103271'},
    {label: 'Atendimento', value: 'Nova Venécia - ES e Online com hora marcada'},
  ],
  ctaLabel: 'Falar no WhatsApp',
  image: './media/foto-sobre.jpg',
  alt: 'Retrato da nutricionista Dra. Eliziani Andrade segurando livro de Nutrição',
} as const;

export const faqSection = {
  eyebrow: 'Dúvidas rápidas',
  headingBefore: 'Perguntas ',
  headingSerif: 'frequentes',
  headingAfter: '.',
  subtitle: 'Respostas diretas antes de agendar sua consulta.',
  items: [
    {
      question: 'Como funciona o agendamento de horários?',
      answer:
        'Os atendimentos (presenciais e online) são realizados exclusivamente mediante agendamento prévio. Chame no WhatsApp para consultarmos a disponibilidade de datas e horários.',
    },
    {
      question: 'Preciso levar exames na primeira consulta?',
      answer:
        'Não é obrigatório. Se tiver exames recentes (últimos 6 meses), basta levar no dia da consulta ou enviar antes da teleconsulta.',
    },
    {
      question: 'Como funcionam os retornos?',
      answer:
        'O retorno não está incluso na consulta inicial, mas possui valor diferenciado (mais acessível) para pacientes em acompanhamento.',
    },
    {
      question: 'Quais são as formas de pagamento e valores?',
      answer:
        'Atendimentos particulares com pagamento via Pix, dinheiro ou cartão de crédito (opção de parcelamento com acréscimo). Como há diferentes serviços, planos trimestrais e protocolos, os valores são informados de forma personalizada pelo WhatsApp.',
    },
  ] as const,
} as const;

export const scheduling = {
  eyebrow: 'Agendamento',
  headingBefore: 'Vamos dar o ',
  headingSerif: 'primeiro',
  headingAfter: ' passo na sua alimentação?',
  subtitle:
    'Escolha o serviço e a modalidade para abrir o WhatsApp com sua mensagem pronta — leva menos de 1 minuto.',
  goals: [
    'Avaliação Nutricional',
    'Consulta Nutricional (Individual, Infantil, 60+, Casal ou Família)',
    'Plano Trimestral (Individual ou Casal)',
    'Protocolo Tirzepatida / Semaglutida ou Menopausa',
    'Acompanhamento Gestacional',
    'Quero tirar dúvidas e escolher o melhor formato',
  ] as const,
  modalities: ['Presencial', 'Online (Teleconsulta)', 'Ainda estou em dúvida'] as const,
  shifts: ['Manhã', 'Tarde', 'Noite', 'Horário flexível'] as const,
  submitLabel: 'Enviar no WhatsApp',
} as const;

export const ethics = {
  cfn: 'Conteúdo informativo e educativo. Não substitui consulta nutricional individualizada. Atendimento em conformidade com o Código de Ética do Nutricionista (CFN).',
  lgpd: 'Privacidade (LGPD): os dados do pré-agendamento não ficam armazenados no site; servem apenas para montar sua mensagem no WhatsApp.',
} as const;

export function buildWhatsAppUrl(params?: {
  name?: string;
  goal?: string;
  modality?: string;
  shift?: string;
  rawMessage?: string;
}): string {
  const text =
    params?.rawMessage ??
    [
      'Olá, Dra. Eliziani! Vim pelo seu site e gostaria de consultar disponibilidade de agendamento.',
      params?.name?.trim() ? `• Nome: ${params.name.trim()}` : null,
      params?.goal ? `• Interesse: ${params.goal}` : null,
      params?.modality ? `• Modalidade: ${params.modality}` : null,
      params?.shift ? `• Preferência de turno: ${params.shift}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  return `https://wa.me/${professional.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window === 'undefined') return;
  const gtag = (window as Window & {gtag?: (...args: unknown[]) => void}).gtag;
  if (typeof gtag === 'function') {
    gtag('event', name, params);
  }
}
