import {mkdirSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const rootDir = resolve(import.meta.dirname, '..');
const distDir = resolve(rootDir, 'dist');

const SITE_URL = 'https://nutrilizi.com.br';
const MAPS_URL = 'https://maps.app.goo.gl/c7UwNzzox8orm9gu9';
const INSTAGRAM_URL = 'https://instagram.com/nutrilizi_';
const WHATSAPP_NUMBER = '5527997757163';

function waUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const pages = [
  {
    slug: 'nutricionista-nova-venecia',
    shortLabel: 'Nutricionista em Nova Venécia - ES',
    title: 'Nutricionista em Nova Venécia - ES | Dra. Eliziani Andrade (CRN 26103271)',
    description:
      'Atendimento nutricional presencial em Nova Venécia - ES (Studio Ariadine Ribeiro, bairro Beira Rio) com a Dra. Eliziani Andrade (CRN 26103271). Avaliação antropométrica, planos no app WebDiet, protocolos clínicos e atendimento para toda a região.',
    eyebrow: 'Atendimento Presencial · Nova Venécia - ES e Região',
    h1Before: 'Nutricionista em ',
    h1Serif: 'Nova Venécia',
    h1After: ' - ES para a sua rotina real.',
    lead: 'Consultas presenciais no Studio Ariadine Ribeiro (Beira Rio, próximo ao Cidade Hotel) com avaliação antropométrica completa, escuta acolhedora e plano alimentar entregue no aplicativo WebDiet.',
    image: '/media/foto-hero.jpg',
    imageAlt: 'Dra. Eliziani Andrade, nutricionista em Nova Venécia - ES',
    whatsappMessage:
      'Olá, Dra. Eliziani! Encontrei sua página de atendimento em Nova Venécia - ES e gostaria de consultar horários disponíveis para consulta presencial.',
    highlights: [
      {label: 'Localização', value: 'R. Guaracy, 135 — Beira Rio'},
      {label: 'Referência', value: 'Studio Ariadine Ribeiro'},
      {label: 'Registro', value: 'CRN 26103271'},
    ],
    sections: [
      {
        heading: 'Como funciona a consulta presencial em Nova Venécia',
        paragraphs: [
          'Cada consulta com a Dra. Eliziani de Andrade Ferreira de Sá (CRN 26103271) começa com escuta sem julgamentos. Antes de pensar em cardápio, mapeamos seus horários de trabalho ou estudo, suas preferências alimentares, histórico de saúde, exames laboratoriais e objetivos.',
          'Em consultório, você realiza a avaliação antropométrica completa para identificar sua composição corporal e acompanhar a evolução de forma precisa — sem depender apenas do número da balança.',
          'Ao final, seu plano alimentar é disponibilizado no aplicativo WebDiet, com refeições organizadas por horário, lista de substituições prática e lista de compras automática para facilitar a semana.',
        ],
      },
      {
        heading: 'Serviços disponíveis no consultório',
        list: [
          'Avaliação Nutricional completa (composição corporal, hábitos e exames)',
          'Consulta Nutricional Individual (emagrecimento sustentável, clínica, estética e esportiva)',
          'Atendimento Infantil, Pessoas 60+, Casal e Família',
          'Planos Trimestrais (Individual e Casal) com acompanhamento contínuo',
          'Protocolos especializados: Menopausa, Saúde da Mulher e suporte nutricional para Tirzepatida e Semaglutida',
          'Acompanhamento Gestacional trimestre a trimestre',
        ],
      },
      {
        heading: 'Atendimento para Nova Venécia e cidades da região',
        paragraphs: [
          'O consultório no bairro Beira Rio (próximo ao Cidade Hotel) recebe pacientes de toda Nova Venécia e também de cidades vizinhas como São Gabriel da Palha, Boa Esperança, Vila Pavão, São Mateus e Barra de São Francisco.',
          'Para quem mora em outra cidade ou prefere evitar deslocamento, também há opção de teleconsulta online regulamentada pelo Conselho Federal de Nutrição (CFN), com a mesma dedicação clínica e acesso completo ao WebDiet.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Onde fica o consultório da Dra. Eliziani em Nova Venécia - ES?',
        a: 'O atendimento presencial acontece no Studio Ariadine Ribeiro, na R. Guaracy, 135 — Beira Rio, Nova Venécia - ES (próximo ao Cidade Hotel), exclusivamente mediante agendamento prévio.',
      },
      {
        q: 'Preciso levar exames laboratoriais na primeira consulta?',
        a: 'Não é obrigatório. Caso você tenha exames recentes (dos últimos 6 meses), basta levar no dia do atendimento para enriquecer a avaliação clínica.',
      },
      {
        q: 'Quais são as formas de pagamento?',
        a: 'Os atendimentos são particulares com pagamento via Pix, dinheiro ou cartão de crédito (com opção de parcelamento). Os valores variam conforme o serviço ou plano trimestral e são informados pelo WhatsApp.',
      },
    ],
  },
  {
    slug: 'suporte-nutricional-tirzepatida-semaglutida',
    shortLabel: 'Suporte Nutricional: Tirzepatida & Semaglutida',
    title: 'Suporte Nutricional para Tirzepatida e Semaglutida | Dra. Eliziani Andrade',
    description:
      'Acompanhamento nutricional complementar ao tratamento médico com Tirzepatida e Semaglutida em Nova Venécia - ES e Online. Foco em preservação de massa muscular, proteína adequada e manejo alimentar de sintomas.',
    eyebrow: 'Protocolo Clínico · Presencial em Nova Venécia & Online',
    h1Before: 'Suporte nutricional para ',
    h1Serif: 'Tirzepatida',
    h1After: ' e Semaglutida.',
    lead: 'Conduta nutricional especializada e complementar ao acompanhamento médico, focada em preservar sua massa muscular, garantir nutrientes essenciais e aliviar desconfortos gastrointestinais.',
    image: '/media/foto-avaliacao.jpg',
    imageAlt: 'Dra. Eliziani Andrade realizando avaliação antropométrica para monitoramento de massa magra',
    whatsappMessage:
      'Olá, Dra. Eliziani! Vim pelo site e gostaria de saber mais sobre o acompanhamento nutricional de suporte à Tirzepatida / Semaglutida.',
    highlights: [
      {label: 'Foco Clínico', value: 'Preservação de massa magra'},
      {label: 'Atuação', value: 'Complementar ao médico'},
      {label: 'Formatos', value: 'Nova Venécia - ES & Online'},
    ],
    sections: [
      {
        heading: 'Por que o acompanhamento nutricional faz tanta diferença nesse tratamento?',
        paragraphs: [
          'Medicações prescritas por médicos — como a tirzepatida e a semaglutida — reduzem significativamente o apetite e desaceleram o esvaziamento gástrico. Sem planejamento nutricional adequado, a baixa ingestão de proteínas e micronutrientes pode levar à perda indesejada de massa muscular, fadiga, queda de cabelo e efeito rebote após o término do protocolo.',
          'O papel da nutricionista é complementar ao acompanhamento médico: transformar cada refeição menor em uma refeição nutricionalmente densa, respeitando sua saciedade, seus horários e seu conforto digestivo.',
        ],
      },
      {
        heading: 'O que trabalhamos no protocolo nutricional',
        list: [
          'Cálculo e distribuição inteligente de proteínas para proteger a massa magra durante a perda de peso',
          'Estratégias alimentares para manejo de sintomas comuns (náuseas, refluxo, empachamento e constipação)',
          'Adequação de fibras, hidratação e micronutrientes com foco em energia e saúde metabólica',
          'Monitoramento de composição corporal em consultório (ou guiado no online) para acompanhar gordura vs. músculo',
          'Construção gradual de hábitos sustentáveis no aplicativo WebDiet para manter resultados a longo prazo',
        ],
      },
      {
        heading: 'Conduta ética e baseada em ciência',
        paragraphs: [
          'A prescrição de medicamentos é ato exclusivo do médico. O acompanhamento nutricional com a Dra. Eliziani Andrade (CRN 26103271) atua em total conformidade com o Código de Ética do Nutricionista (CFN), oferecendo suporte alimentar individualizado para pacientes que já estão em acompanhamento médico — tanto presencialmente em Nova Venécia - ES quanto por teleconsulta.',
        ],
      },
    ],
    faqs: [
      {
        q: 'A nutricionista prescreve Tirzepatida ou Semaglutida?',
        a: 'Não. A prescrição medicamentosa é exclusiva do médico. A Dra. Eliziani realiza o suporte nutricional complementar para cuidar da alimentação, preservar massa muscular e manejar sintomas durante o tratamento.',
      },
      {
        q: 'Quando é o melhor momento para iniciar o acompanhamento nutricional?',
        a: 'O ideal é começar junto com o início do tratamento médico (ou mesmo antes), mas também é muito benéfico iniciar em qualquer fase para corrigir déficit proteico, desconfortos digestivos ou preparar a fase de manutenção.',
      },
      {
        q: 'Posso fazer esse protocolo de forma online?',
        a: 'Sim! O protocolo está disponível presencialmente em Nova Venécia - ES e por teleconsulta online para qualquer cidade, com envio digital de exames e plano no aplicativo WebDiet.',
      },
    ],
  },
  {
    slug: 'nutricao-menopausa-saude-da-mulher',
    shortLabel: 'Nutrição na Menopausa & Saúde da Mulher',
    title: 'Nutrição na Menopausa e Saúde da Mulher | Dra. Eliziani Andrade - Nova Venécia',
    description:
      'Protocolo nutricional especializado para climatério, menopausa e saúde da mulher com a Dra. Eliziani Andrade (CRN 26103271). Energia, composição corporal, saúde óssea e rotina alimentar leve em Nova Venécia - ES e Online.',
    eyebrow: 'Saúde da Mulher · Pós-graduação Especializada',
    h1Before: 'Nutrição na ',
    h1Serif: 'Menopausa',
    h1After: ' e Saúde da Mulher.',
    lead: 'Estratégias nutricionais baseadas em evidência para atravessar o climatério e a menopausa com mais disposição, proteção muscular e óssea, sono melhor e uma relação leve com a comida.',
    image: '/media/foto-consulta.jpg',
    imageAlt: 'Dra. Eliziani Andrade elaborando plano alimentar voltado à saúde da mulher',
    whatsappMessage:
      'Olá, Dra. Eliziani! Vim pelo site e gostaria de conhecer o acompanhamento nutricional para Menopausa e Saúde da Mulher.',
    highlights: [
      {label: 'Especialização', value: 'Saúde da Mulher & Estética'},
      {label: 'Pilares', value: 'Energia, Músculo & Ossos'},
      {label: 'Atendimento', value: 'Nova Venécia - ES & Online'},
    ],
    sections: [
      {
        heading: 'O corpo muda — a alimentação precisa evoluir junto',
        paragraphs: [
          'Durante a perimenopausa e a menopausa, a queda gradual de estrogênio altera a forma como o organismo armazena gordura (especialmente na região abdominal), reduz a massa muscular mais rapidamente e aumenta a necessidade de cuidados com ossos, coração e qualidade do sono.',
          'Dietas restritivas que talvez funcionassem aos 25 anos costumam piorar o cansaço, a irritabilidade e a perda muscular nessa fase. Com pós-graduação em Saúde da Mulher, Nutrição Estética e Esportiva, a Dra. Eliziani estrutura um plano realista para o seu momento hormonal.',
        ],
      },
      {
        heading: 'Principais focos do Protocolo Menopausa',
        list: [
          'Recomposição corporal com foco em preservação e ganho de massa magra e redução de gordura visceral',
          'Estratégias nutricionais para suporte à saúde óssea (cálcio, vitamina D, magnésio e proteínas)',
          'Ajustes alimentares que contribuem para mais disposição, controle glicêmico e melhor qualidade do sono',
          'Atenção à saúde intestinal, hidratação e manejo alimentar de inchaço e ondas de calor',
          'Plano prático no app WebDiet, adaptado à rotina da casa e sem terrorismo nutricional',
        ],
      },
      {
        heading: 'Cuidado em todas as fases da saúde feminina',
        paragraphs: [
          'Além do climatério e da menopausa, o consultório atende mulheres com foco em saúde metabólica, estética, rotina esportiva, SOP, endometriose e planejamento familiar — sempre com escuta acolhedora e conduta individualizada.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Ainda estou na pré-menopausa (climatério). Já vale fazer o acompanhamento?',
        a: 'Sim! Iniciar o ajuste nutricional ainda no climatério é uma das melhores formas de proteger massa muscular, saúde óssea e composição corporal antes que os sintomas se intensifiquem.',
      },
      {
        q: 'O plano exige suplementos caros ou alimentos difíceis de encontrar?',
        a: 'Não. A base do plano é comida de verdade, acessível na sua rotina. Suplementações só são avaliadas de forma individualizada quando há real necessidade clínica ou laboratorial.',
      },
      {
        q: 'Como funciona o atendimento presencial e online?',
        a: 'Você pode agendar presencialmente em Nova Venécia - ES (Studio Ariadine Ribeiro, Beira Rio) ou por teleconsulta online com a mesma estrutura e acesso ao aplicativo WebDiet.',
      },
    ],
  },
  {
    slug: 'acompanhamento-gestacional',
    shortLabel: 'Acompanhamento Gestacional',
    title: 'Nutricionista Gestacional em Nova Venécia - ES e Online | Dra. Eliziani Andrade',
    description:
      'Acompanhamento nutricional gestacional trimestre a trimestre com a Dra. Eliziani Andrade (CRN 26103271). Adequação de nutrientes, manejo de enjoos, azia, inchaço e exames gestacionais em Nova Venécia - ES e Online.',
    eyebrow: 'Materno-Infantil · Trimestre a Trimestre',
    h1Before: 'Acompanhamento ',
    h1Serif: 'Gestacional',
    h1After: ' com ciência e acolhimento.',
    lead: 'Cuidado nutricional individualizado para a saúde da mãe e o desenvolvimento saudável do bebê em cada trimestre da gestação — com praticidade no dia a dia.',
    image: '/media/foto-sobre.jpg',
    imageAlt: 'Dra. Eliziani Andrade segurando livro de Nutrição da gestação ao envelhecimento',
    whatsappMessage:
      'Olá, Dra. Eliziani! Vim pelo site e gostaria de informações sobre o Acompanhamento Nutricional Gestacional.',
    highlights: [
      {label: 'Jornada', value: '1º, 2º e 3º Trimestres'},
      {label: 'Cuidado', value: 'Mãe, Bebê & Exames'},
      {label: 'Formatos', value: 'Presencial & Teleconsulta'},
    ],
    sections: [
      {
        heading: 'Cada trimestre traz uma necessidade diferente',
        paragraphs: [
          'A gestação não é fase de "comer por dois", nem de passar por restrições extremas. Cada trimestre exige ajustes específicos de energia, proteínas, ferro, folato, cálcio, colina, ômega-3 e hidratação para sustentar o crescimento do bebê e o bem-estar materno.',
          'O acompanhamento nutricional com a Dra. Eliziani Andrade caminha junto ao seu pré-natal médico, ajustando o plano conforme seus sintomas, aversões alimentares e exames laboratoriais.',
        ],
      },
      {
        heading: 'Como a nutrição ajuda durante a gravidez',
        list: [
          'Manejo alimentar prático para enjoos, azia, refluxo, inchaço e constipação intestinal',
          'Acompanhamento do ganho de peso saudável de acordo com cada trimestre gestacional',
          'Conduta alimentar direcionada diante de alterações em exames (como glicemia/diabetes gestacional, anemia ou pressão arterial), em conjunto com seu obstetra',
          'Orientação segura sobre higiene alimentar e escolhas do dia a dia',
          'Preparação nutricional para o pós-parto e fase de amamentação',
        ],
      },
      {
        heading: 'Praticidade no aplicativo WebDiet',
        paragraphs: [
          'Sabemos que a rotina da gestante muda semana a semana. Por isso, todo o cardápio, opções de lanches rápidos, lista de substituições e lista de compras ficam organizados no aplicativo WebDiet no seu celular.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Com quantas semanas devo procurar uma nutricionista na gestação?',
        a: 'O acompanhamento pode começar desde o planejamento para engravidar (tentantes) ou em qualquer semana da gestação. Quanto antes iniciar, mais tranquilo fica o manejo de sintomas e a adequação nutricional.',
      },
      {
        q: 'A Dra. Eliziani acompanha gestantes com diabetes gestacional ou anemia?',
        a: 'Sim! A conduta nutricional é ajustada aos seus exames laboratoriais e às orientações do seu obstetra, ajudando no controle glicêmico e na reposição nutricional com leveza.',
      },
      {
        q: 'Posso fazer o acompanhamento gestacional online?',
        a: 'Sim! Para gestantes de outras cidades ou que preferem o conforto de casa, a teleconsulta regulamentada pelo CFN oferece o mesmo cuidado individualizado e envio digital de exames.',
      },
    ],
  },
  {
    slug: 'nutricionista-online-es',
    shortLabel: 'Nutricionista Online (Teleconsulta)',
    title: 'Nutricionista Online (Teleconsulta) no ES e Brasil | Dra. Eliziani Andrade',
    description:
      'Consulta nutricional online regulamentada pelo CFN com a Dra. Eliziani Andrade (CRN 26103271). Atendimento por videochamada, guia simples de medidas em casa e plano alimentar completo no aplicativo WebDiet.',
    eyebrow: 'Teleconsulta Regulamentada pelo CFN · Todo o Brasil',
    h1Before: 'Nutricionista ',
    h1Serif: 'Online',
    h1After: ' com a mesma dedicação do consultório.',
    lead: 'Atendimento individualizado por videochamada no conforto da sua casa ou trabalho — para pacientes de todo o Espírito Santo e do Brasil, com acesso completo ao aplicativo WebDiet.',
    image: '/media/foto-webdiet.jpg',
    imageAlt: 'Dra. Eliziani Andrade apresentando plano alimentar no aplicativo WebDiet',
    whatsappMessage:
      'Olá, Dra. Eliziani! Vim pelo site e gostaria de agendar uma Consulta Nutricional Online (Teleconsulta).',
    highlights: [
      {label: 'Regulamentação', value: 'Autorizada pelo CFN'},
      {label: 'Ferramenta', value: 'Incluso App WebDiet'},
      {label: 'Abrangência', value: 'ES & Todo o Brasil'},
    ],
    sections: [
      {
        heading: 'Como funciona a consulta nutricional online passo a passo',
        paragraphs: [
          'A teleconsulta com a Dra. Eliziani Andrade (CRN 26103271) segue o mesmo rigor clínico e acolhimento do consultório presencial em Nova Venécia - ES. Antes do encontro, você pode enviar seus exames recentes em PDF ou foto pelo WhatsApp.',
          'Durante a videochamada, conversamos com calma sobre sua rotina, horários, paladar, histórico de saúde e objetivos. Você também recebe um guia simples e ilustrado para acompanhar medidas corporais em casa com facilidade.',
          'Seu plano alimentar individualizado é liberado diretamente no aplicativo WebDiet, com horários das refeições, lista de substituições, lista de compras automática e acompanhamento da evolução no celular.',
        ],
      },
      {
        heading: 'Para quem a teleconsulta é ideal',
        list: [
          'Moradores de cidades do Espírito Santo (São Mateus, Linhares, Vitória, Vila Velha, Serra, Colatina, São Gabriel da Palha, Barra de São Francisco e região) e de qualquer lugar do Brasil',
          'Quem tem rotina corrida e prefere economizar o tempo de deslocamento até o consultório',
          'Pacientes em planos trimestrais (Individual ou Casal), protocolos clínicos (Menopausa, Tirzepatida/Semaglutida) ou acompanhamento gestacional',
          'Quem busca praticidade sem abrir mão de escuta ativa, ciência atualizada e plano possível no dia a dia',
        ],
      },
    ],
    faqs: [
      {
        q: 'A consulta nutricional online funciona mesmo sem avaliação presencial?',
        a: 'Sim! A teleconsulta é regulamentada pelo Conselho Federal de Nutrição (CFN). Utilizamos anamnese completa, exames laboratoriais enviados digitalmente e um guia prático para acompanhar medidas em casa.',
      },
      {
        q: 'Por qual aplicativo acontece a consulta online?',
        a: 'A consulta é feita por videochamada (Google Meet ou WhatsApp Vídeo, conforme sua preferência) e o plano alimentar é entregue no aplicativo WebDiet.',
      },
      {
        q: 'Como agendar minha teleconsulta?',
        a: 'Basta clicar no botão de WhatsApp abaixo para consultar os dias e horários disponíveis (manhã, tarde ou noite) com a Dra. Eliziani.',
      },
    ],
  },
];

function renderPage(page) {
  const canonical = `${SITE_URL}/${page.slug}/`;
  const ogImage = `${SITE_URL}${page.image}`;
  const related = pages.filter((p) => p.slug !== page.slug);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: page.title,
        description: page.description,
        inLanguage: 'pt-BR',
        isPartOf: {'@id': `${SITE_URL}/#business`},
        author: {'@id': `${SITE_URL}/#person`},
        publisher: {'@id': `${SITE_URL}/#business`},
        primaryImageOfPage: ogImage,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.shortLabel,
            item: canonical,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };

  const sectionsHtml = page.sections
    .map(
      (sec) => `
      <section class="content-block">
        <h2>${esc(sec.heading)}</h2>
        ${(sec.paragraphs ?? []).map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        ${
          sec.list
            ? `<ul>
          ${sec.list.map((li) => `<li>${esc(li)}</li>`).join('\n          ')}
        </ul>`
            : ''
        }
      </section>`,
    )
    .join('\n');

  const faqsHtml = page.faqs
    .map(
      (f, idx) => `
      <details class="faq-item"${idx === 0 ? ' open' : ''}>
        <summary>${esc(f.q)}</summary>
        <p>${esc(f.a)}</p>
      </details>`,
    )
    .join('\n');

  const highlightsHtml = page.highlights
    .map(
      (h) => `
      <div class="stat">
        <span class="stat-label">${esc(h.label)}</span>
        <span class="stat-value">${esc(h.value)}</span>
      </div>`,
    )
    .join('\n');

  const relatedHtml = related
    .map(
      (r) => `
      <a class="related-card" href="/${r.slug}/">
        <span>${esc(r.shortLabel)}</span>
        <span aria-hidden="true">→</span>
      </a>`,
    )
    .join('\n');

  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-EZB0KQY2LS"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-EZB0KQY2LS');
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (href.indexOf('wa.me/') !== -1) {
          gtag('event', 'whatsapp_click', {event_category: 'lead', link_url: href, page_path: location.pathname});
        } else if (href.indexOf('maps.app.goo.gl') !== -1) {
          gtag('event', 'google_maps_click', {event_category: 'engagement', link_url: href, page_path: location.pathname});
        }
      });
    </script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#F2ECE2" />
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${ogImage}" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>
      :root {
        --paper: #F2ECE2;
        --paper-2: #FBF8F3;
        --sand: #E8DFD1;
        --sand-line: #D6CAB8;
        --ink: #101B16;
        --ink-line: #263A31;
        --sage: #2F4B3E;
        --sage-muted: #52645B;
        --mist: #A7B5AD;
        --ivory: #F5F0E8;
        --accent: #C26B3B;
        --accent-light: #E09164;
        --accent-text: #964A20;
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body {
        background: var(--paper);
        color: var(--ink);
        font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, sans-serif;
        line-height: 1.65;
        -webkit-font-smoothing: antialiased;
      }
      a { color: inherit; text-decoration: none; }
      .wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
      .topbar {
        position: sticky;
        top: 0;
        z-index: 40;
        background: rgba(242, 236, 226, 0.92);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid var(--sand-line);
      }
      .topbar-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 14px 0;
      }
      .brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        font-size: 0.92rem;
        letter-spacing: -0.02em;
      }
      .brand-mark {
        width: 30px;
        height: 30px;
        border-radius: 999px;
        background: var(--sage);
        color: var(--ivory);
        display: grid;
        place-items: center;
        font-family: 'Instrument Serif', Georgia, serif;
        font-style: italic;
        font-size: 0.98rem;
      }
      .top-actions { display: flex; align-items: center; gap: 12px; }
      .link-home {
        font-size: 0.85rem;
        color: var(--sage-muted);
        font-weight: 500;
      }
      .link-home:hover { color: var(--ink); }
      .btn-accent {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background: var(--accent);
        color: var(--ivory);
        font-weight: 600;
        font-size: 0.85rem;
        padding: 10px 18px;
        border-radius: 999px;
        transition: background 0.2s ease, transform 0.2s ease;
      }
      .btn-accent:hover { background: var(--accent-text); transform: translateY(-1px); }
      .btn-dark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background: var(--ink);
        color: var(--ivory);
        font-weight: 600;
        font-size: 0.92rem;
        padding: 13px 24px;
        border-radius: 999px;
        transition: background 0.2s ease;
      }
      .btn-dark:hover { background: var(--sage); }
      .btn-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 1px solid var(--sand-line);
        background: var(--paper-2);
        color: var(--ink);
        font-weight: 600;
        font-size: 0.9rem;
        padding: 12px 22px;
        border-radius: 999px;
      }
      .btn-outline:hover { border-color: var(--ink); }
      .breadcrumb {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.7rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--sage-muted);
        padding-top: 28px;
      }
      .breadcrumb a:hover { color: var(--accent-text); }
      .hero {
        display: grid;
        gap: 36px;
        padding: 28px 0 48px;
        align-items: center;
      }
      @media (min-width: 860px) {
        .hero { grid-template-columns: 1.2fr 0.8fr; padding: 36px 0 64px; }
      }
      .eyebrow {
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.72rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--accent-text);
        font-weight: 500;
      }
      h1 {
        margin-top: 14px;
        font-size: clamp(2.1rem, 4.6vw, 3.6rem);
        line-height: 1.04;
        letter-spacing: -0.028em;
        font-weight: 600;
      }
      .serif {
        font-family: 'Instrument Serif', Georgia, serif;
        font-style: italic;
        font-weight: 400;
        color: var(--accent-text);
        font-size: 1.08em;
      }
      .lead {
        margin-top: 20px;
        font-size: 1.05rem;
        color: var(--sage-muted);
        max-width: 56ch;
      }
      .cta-row {
        margin-top: 28px;
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .stats {
        margin-top: 30px;
        padding-top: 22px;
        border-top: 1px solid var(--sand-line);
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 16px;
      }
      .stat-label {
        display: block;
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.68rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--sage-muted);
      }
      .stat-value {
        display: block;
        margin-top: 4px;
        font-weight: 600;
        font-size: 0.94rem;
      }
      .hero-media {
        border-radius: 26px;
        overflow: hidden;
        border: 1px solid var(--sand-line);
        background: var(--paper-2);
        aspect-ratio: 4 / 5;
        max-height: 520px;
        width: 100%;
      }
      .hero-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 20%;
        display: block;
      }
      .article-grid {
        display: grid;
        gap: 28px;
        padding-bottom: 64px;
      }
      @media (min-width: 860px) {
        .article-grid { grid-template-columns: 1fr 340px; align-items: start; }
      }
      .content-card {
        background: var(--paper-2);
        border: 1px solid var(--sand-line);
        border-radius: 26px;
        padding: 32px 26px;
      }
      @media (min-width: 640px) {
        .content-card { padding: 42px 44px; }
      }
      .content-block + .content-block {
        margin-top: 34px;
        padding-top: 30px;
        border-top: 1px solid var(--sand-line);
      }
      h2 {
        font-size: clamp(1.35rem, 2.2vw, 1.75rem);
        line-height: 1.2;
        letter-spacing: -0.02em;
        font-weight: 600;
        margin-bottom: 14px;
      }
      .content-block p + p { margin-top: 14px; }
      .content-block p { color: #26352E; font-size: 0.98rem; }
      .content-block ul {
        list-style: none;
        display: grid;
        gap: 12px;
        margin-top: 12px;
      }
      .content-block li {
        position: relative;
        padding-left: 20px;
        color: #1F2E27;
        font-size: 0.96rem;
      }
      .content-block li::before {
        content: '';
        position: absolute;
        left: 0;
        top: 10px;
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: var(--accent);
      }
      .faq-wrap {
        margin-top: 36px;
        padding-top: 30px;
        border-top: 1px solid var(--sand-line);
      }
      .faq-item {
        border: 1px solid var(--sand-line);
        border-radius: 16px;
        background: var(--paper);
        padding: 16px 20px;
        margin-top: 12px;
      }
      .faq-item summary {
        cursor: pointer;
        font-weight: 600;
        font-size: 0.96rem;
        list-style: none;
      }
      .faq-item p {
        margin-top: 10px;
        font-size: 0.92rem;
        color: var(--sage-muted);
      }
      .sidebar {
        display: grid;
        gap: 18px;
      }
      .side-box {
        background: var(--ink);
        color: var(--ivory);
        border-radius: 24px;
        padding: 28px 24px;
      }
      .side-box .eyebrow { color: var(--accent-light); }
      .side-box h3 {
        margin-top: 10px;
        font-size: 1.35rem;
        line-height: 1.2;
        letter-spacing: -0.02em;
      }
      .side-box p {
        margin-top: 10px;
        font-size: 0.9rem;
        color: var(--mist);
      }
      .side-box .btn-accent { margin-top: 20px; width: 100%; padding: 13px 18px; }
      .side-box .maps-link {
        display: inline-block;
        margin-top: 14px;
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.72rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--accent-light);
      }
      .side-box .maps-link:hover { text-decoration: underline; }
      .related-box {
        background: var(--paper-2);
        border: 1px solid var(--sand-line);
        border-radius: 24px;
        padding: 24px;
      }
      .related-box h3 {
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.72rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--sage-muted);
        margin-bottom: 14px;
      }
      .related-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 0;
        border-top: 1px solid var(--sand-line);
        font-size: 0.9rem;
        font-weight: 500;
      }
      .related-card:first-of-type { border-top: none; padding-top: 4px; }
      .related-card:hover { color: var(--accent-text); }
      footer {
        background: var(--ink);
        color: var(--ivory);
        border-top: 1px solid var(--ink-line);
        padding: 40px 0;
        font-size: 0.85rem;
      }
      .footer-grid {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 20px;
        align-items: center;
      }
      .footer-links { display: flex; flex-wrap: wrap; gap: 18px; color: var(--mist); }
      .footer-links a:hover { color: var(--accent-light); }
      .ethics {
        margin-top: 22px;
        padding-top: 18px;
        border-top: 1px solid var(--ink-line);
        color: var(--mist);
        font-size: 0.78rem;
        opacity: 0.85;
      }
    </style>
  </head>
  <body>
    <header class="topbar">
      <div class="wrap topbar-inner">
        <a class="brand" href="/">
          <img src="/media/logo-mark-dark.png" alt="" width="183" height="128" style="height: 28px; width: auto; display: block;" />
          <span>Eliziani Andrade</span>
        </a>
        <div class="top-actions">
          <a class="link-home" href="/">Página inicial</a>
          <a class="btn-accent" href="${waUrl(page.whatsappMessage)}" target="_blank" rel="noreferrer">
            Agendar consulta
          </a>
        </div>
      </div>
    </header>

    <main class="wrap">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Início</a>
        <span aria-hidden="true">/</span>
        <span>${esc(page.shortLabel)}</span>
      </nav>

      <section class="hero">
        <div>
          <p class="eyebrow">${esc(page.eyebrow)}</p>
          <h1>${esc(page.h1Before)}<em class="serif">${esc(page.h1Serif)}</em>${esc(page.h1After)}</h1>
          <p class="lead">${esc(page.lead)}</p>
          <div class="cta-row">
            <a class="btn-dark" href="${waUrl(page.whatsappMessage)}" target="_blank" rel="noreferrer">
              Consultar horários no WhatsApp →
            </a>
            <a class="btn-outline" href="/">Ver todos os serviços</a>
          </div>
          <div class="stats">
            ${highlightsHtml}
          </div>
        </div>
        <div class="hero-media">
          <img src="${page.image}" alt="${esc(page.imageAlt)}" width="682" height="1024" loading="eager" />
        </div>
      </section>

      <div class="article-grid">
        <article class="content-card">
          ${sectionsHtml}
          <section class="faq-wrap" aria-label="Perguntas frequentes">
            <h2>Perguntas frequentes</h2>
            ${faqsHtml}
          </section>
        </article>

        <aside class="sidebar">
          <div class="side-box">
            <p class="eyebrow">CRN 26103271 · Agendamento</p>
            <h3>Dra. Eliziani de Andrade Ferreira de Sá</h3>
            <p>
              Presencial em Nova Venécia - ES (Studio Ariadine Ribeiro — R. Guaracy, 135, Beira Rio) e Online por teleconsulta.
            </p>
            <a class="btn-accent" href="${waUrl(page.whatsappMessage)}" target="_blank" rel="noreferrer">
              Falar no WhatsApp · (27) 99775-7163
            </a>
            <a class="maps-link" href="${MAPS_URL}" target="_blank" rel="noreferrer">
              Ver perfil e avaliações no Google ↗
            </a>
          </div>

          <div class="related-box">
            <h3>Outros guias e especialidades</h3>
            ${relatedHtml}
          </div>
        </aside>
      </div>
    </main>

    <footer>
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <strong>Dra. Eliziani de Andrade Ferreira de Sá</strong> · Nutricionista (CRN 26103271) · Nova Venécia - ES
          </div>
          <div class="footer-links">
            <a href="/">Site principal</a>
            <a href="${MAPS_URL}" target="_blank" rel="noreferrer">Google Maps ↗</a>
            <a href="${INSTAGRAM_URL}" target="_blank" rel="noreferrer">Instagram @nutrilizi_ ↗</a>
            <a href="${waUrl(page.whatsappMessage)}" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <p class="ethics">
          Conteúdo informativo e educativo. Não substitui consulta nutricional individualizada. Atendimento em conformidade com o Código de Ética do Nutricionista (CFN).
        </p>
      </div>
    </footer>
  </body>
</html>
`;
}

for (const page of pages) {
  const dir = resolve(distDir, page.slug);
  mkdirSync(dir, {recursive: true});
  writeFileSync(resolve(dir, 'index.html'), renderPage(page), 'utf-8');
}

console.log(`Geradas ${pages.length} páginas estáticas de SEO local em dist/: ${pages.map((p) => `/${p.slug}/`).join(', ')}`);
