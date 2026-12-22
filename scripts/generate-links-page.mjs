import {mkdirSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const rootDir = resolve(import.meta.dirname, '..');
const outDir = resolve(rootDir, 'dist/links');

const SITE_URL = 'https://nutrilizi.com.br';
const CANONICAL = `${SITE_URL}/links/`;
const MAPS_URL = 'https://maps.app.goo.gl/c7UwNzzox8orm9gu9';
const REVIEW_URL = 'https://g.page/r/CcI7SNbXkdCsEBM/review';
const INSTAGRAM_URL = 'https://instagram.com/nutrilizi_';
const WHATSAPP_NUMBER = '5527997757163';
const GA_ID = 'G-EZB0KQY2LS';

function waUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const primaryWa = waUrl(
  'Olá, Dra. Eliziani! Vim pelo link da bio do Instagram e gostaria de consultar horários disponíveis para agendamento.',
);

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${CANONICAL}#profile`,
  url: CANONICAL,
  name: 'Links Oficiais | Dra. Eliziani Andrade — Nutricionista',
  description:
    'Agende sua consulta presencial em Nova Venécia - ES ou Online com a Dra. Eliziani Andrade (CRN 26103271). Site oficial, WhatsApp, protocolos e localização no Google Maps.',
  mainEntity: {'@id': `${SITE_URL}/#person`},
};

const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_ID}');
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        var label = a.getAttribute('data-track') || href;
        if (href.indexOf('wa.me/') !== -1) {
          gtag('event', 'whatsapp_click', {event_category: 'lead', source: 'bio_links', link_label: label, page_path: location.pathname});
        } else if (href.indexOf('maps.app.goo.gl') !== -1) {
          gtag('event', 'google_maps_click', {event_category: 'engagement', source: 'bio_links', link_label: label, page_path: location.pathname});
        } else {
          gtag('event', 'bio_link_click', {event_category: 'navigation', source: 'bio_links', link_label: label, link_url: href});
        }
      });
    </script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#F2ECE2" />
    <title>Dra. Eliziani Andrade | Nutricionista — Links Oficiais</title>
    <meta
      name="description"
      content="Links oficiais da Dra. Eliziani Andrade (CRN 26103271) — Nutricionista em Nova Venécia - ES e Online. Agendamento no WhatsApp, site completo, protocolos e Google Maps."
    />
    <link rel="canonical" href="${CANONICAL}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:url" content="${CANONICAL}" />
    <meta property="og:title" content="Dra. Eliziani Andrade | Nutricionista — Links Oficiais" />
    <meta
      property="og:description"
      content="Agendamento no WhatsApp, site completo, protocolos especializados e localização em Nova Venécia - ES."
    />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:image" content="${SITE_URL}/media/foto-hero.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${SITE_URL}/media/foto-hero.jpg" />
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
        --ink-2: #17251F;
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
        min-height: 100%;
        background: radial-gradient(circle at 50% 0%, #FBF8F3 0%, #F2ECE2 58%, #EAE1D3 100%);
        color: var(--ink);
        font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      a { color: inherit; text-decoration: none; }
      .shell {
        max-width: 520px;
        margin: 0 auto;
        padding: 36px 18px 44px;
      }
      .profile {
        text-align: center;
      }
      .avatar-ring {
        width: 112px;
        height: 112px;
        margin: 0 auto;
        border-radius: 999px;
        padding: 4px;
        background: linear-gradient(135deg, var(--accent) 0%, var(--sage) 100%);
        box-shadow: 0 14px 32px rgba(16, 27, 22, 0.14);
      }
      .avatar-clip {
        width: 100%;
        height: 100%;
        border-radius: 999px;
        overflow: hidden;
        border: 3px solid var(--paper-2);
      }
      .avatar-clip img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 50% 24%;
        transform: scale(1.48);
        transform-origin: 50% 28%;
        display: block;
      }
      .crn-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 16px;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--paper-2);
        border: 1px solid var(--sand-line);
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.68rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--accent-text);
      }
      .dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: var(--accent);
      }
      h1 {
        margin-top: 12px;
        font-size: 1.95rem;
        line-height: 1.08;
        letter-spacing: -0.025em;
        font-weight: 600;
      }
      .serif {
        font-family: 'Instrument Serif', Georgia, serif;
        font-style: italic;
        font-weight: 400;
        font-size: 1.08em;
        color: var(--accent-text);
      }
      .bio {
        margin: 10px auto 0;
        max-width: 38ch;
        font-size: 0.92rem;
        line-height: 1.5;
        color: var(--sage-muted);
      }
      .cta-primary {
        margin-top: 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        background: var(--accent);
        color: var(--ivory);
        border-radius: 20px;
        padding: 18px 20px;
        box-shadow: 0 14px 30px rgba(194, 107, 59, 0.28);
        transition: transform 0.2s ease, background 0.2s ease;
      }
      .cta-primary:hover {
        background: var(--accent-text);
        transform: translateY(-2px);
      }
      .cta-primary .kicker {
        display: block;
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.66rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        opacity: 0.9;
      }
      .cta-primary .label {
        display: block;
        margin-top: 3px;
        font-size: 1.04rem;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .arrow-badge {
        width: 38px;
        height: 38px;
        flex-shrink: 0;
        border-radius: 999px;
        background: rgba(245, 240, 232, 0.18);
        display: grid;
        place-items: center;
        font-size: 1.05rem;
      }
      .section-label {
        margin: 26px 0 10px 4px;
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.68rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--sage-muted);
      }
      .stack {
        display: grid;
        gap: 10px;
      }
      .link-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        background: var(--paper-2);
        border: 1px solid var(--sand-line);
        border-radius: 18px;
        padding: 15px 18px;
        transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
      }
      .link-card:hover {
        border-color: var(--ink);
        transform: translateY(-1px);
        box-shadow: 0 8px 20px rgba(16, 27, 22, 0.06);
      }
      .link-title {
        display: block;
        font-size: 0.96rem;
        font-weight: 600;
        letter-spacing: -0.015em;
        color: var(--ink);
      }
      .link-sub {
        display: block;
        margin-top: 2px;
        font-size: 0.8rem;
        color: var(--sage-muted);
      }
      .link-arrow {
        flex-shrink: 0;
        color: var(--accent-text);
        font-size: 1rem;
        font-weight: 600;
      }
      .google-card {
        margin-top: 22px;
        background: var(--ink);
        color: var(--ivory);
        border-radius: 22px;
        padding: 20px;
        border: 1px solid var(--ink-line);
      }
      .google-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .google-tag {
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.66rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--accent-light);
      }
      .stars {
        font-size: 0.78rem;
        font-weight: 600;
        color: #F6C344;
      }
      .google-title {
        margin-top: 8px;
        font-size: 1.05rem;
        font-weight: 600;
        letter-spacing: -0.015em;
      }
      .google-addr {
        margin-top: 4px;
        font-size: 0.84rem;
        color: var(--mist);
        line-height: 1.45;
      }
      .google-btn {
        margin-top: 14px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(245, 240, 232, 0.1);
        border: 1px solid rgba(245, 240, 232, 0.22);
        color: var(--ivory);
        font-size: 0.84rem;
        font-weight: 600;
        padding: 10px 16px;
        border-radius: 999px;
        transition: background 0.2s ease, border-color 0.2s ease;
      }
      .google-btn:hover {
        background: var(--sage);
        border-color: var(--accent-light);
      }
      .foot {
        margin-top: 28px;
        padding-top: 18px;
        border-top: 1px solid var(--sand-line);
        text-align: center;
      }
      .foot-links {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
        font-family: 'IBM Plex Mono', monospace;
        font-size: 0.72rem;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--sage);
      }
      .foot-links a:hover { color: var(--accent-text); }
      .ethics {
        margin-top: 12px;
        font-size: 0.72rem;
        line-height: 1.5;
        color: var(--sage-muted);
      }
    </style>
  </head>
  <body>
    <main class="shell">
      <header class="profile">
        <div class="avatar-ring">
          <div class="avatar-clip">
            <img
              src="/media/foto-hero.jpg"
              alt="Dra. Eliziani Andrade, nutricionista em Nova Venécia - ES e Online"
              width="200"
              height="200"
            />
          </div>
        </div>
        <div class="crn-pill">
          <span class="dot" aria-hidden="true"></span>
          <span>Nutricionista · CRN 26103271</span>
        </div>
        <h1>Dra. Eliziani <em class="serif">Andrade</em></h1>
        <p class="bio">
          Nutrição Estética, Esportiva &amp; Saúde da Mulher.<br />
          Presencial em Nova Venécia - ES e Online com hora marcada.
        </p>
      </header>

      <a
        class="cta-primary"
        href="${primaryWa}"
        target="_blank"
        rel="noreferrer"
        data-track="whatsapp_principal_bio"
      >
        <span>
          <span class="kicker">Resposta rápida · Hora marcada</span>
          <span class="label">Agendar consulta no WhatsApp</span>
        </span>
        <span class="arrow-badge" aria-hidden="true">→</span>
      </a>

      <p class="section-label">Site &amp; Atendimentos</p>
      <nav class="stack" aria-label="Links principais">
        <a class="link-card" href="/" data-track="site_completo">
          <span>
            <span class="link-title">Conhecer o Site Completo</span>
            <span class="link-sub">Como funciona, app WebDiet, serviços e dúvidas</span>
          </span>
          <span class="link-arrow" aria-hidden="true">→</span>
        </a>

        <a class="link-card" href="/nutricionista-nova-venecia/" data-track="guia_nova_venecia">
          <span>
            <span class="link-title">Atendimento Presencial · Nova Venécia</span>
            <span class="link-sub">Avaliação antropométrica no Studio Ariadine Ribeiro</span>
          </span>
          <span class="link-arrow" aria-hidden="true">→</span>
        </a>

        <a class="link-card" href="/nutricionista-online-es/" data-track="guia_online">
          <span>
            <span class="link-title">Consulta Online (Teleconsulta)</span>
            <span class="link-sub">Regulamentada pelo CFN · Todo o ES e Brasil</span>
          </span>
          <span class="link-arrow" aria-hidden="true">→</span>
        </a>
      </nav>

      <p class="section-label">Protocolos Especializados</p>
      <nav class="stack" aria-label="Protocolos especializados">
        <a
          class="link-card"
          href="/suporte-nutricional-tirzepatida-semaglutida/"
          data-track="guia_tirzepatida_semaglutida"
        >
          <span>
            <span class="link-title">Suporte: Tirzepatida &amp; Semaglutida</span>
            <span class="link-sub">Preservação de massa magra e manejo de sintomas</span>
          </span>
          <span class="link-arrow" aria-hidden="true">→</span>
        </a>

        <a
          class="link-card"
          href="/nutricao-menopausa-saude-da-mulher/"
          data-track="guia_menopausa"
        >
          <span>
            <span class="link-title">Menopausa &amp; Saúde da Mulher</span>
            <span class="link-sub">Energia, composição corporal e saúde hormonal</span>
          </span>
          <span class="link-arrow" aria-hidden="true">→</span>
        </a>

        <a
          class="link-card"
          href="/acompanhamento-gestacional/"
          data-track="guia_gestacional"
        >
          <span>
            <span class="link-title">Acompanhamento Gestacional</span>
            <span class="link-sub">Cuidado nutricional trimestre a trimestre</span>
          </span>
          <span class="link-arrow" aria-hidden="true">→</span>
        </a>
      </nav>

      <section class="google-card" aria-label="Localização e avaliações no Google">
        <div class="google-top">
          <span class="google-tag">Consultório &amp; Avaliações</span>
          <span class="stars" aria-label="Avaliação 5 estrelas no Google">★★★★★ Google</span>
        </div>
        <h2 class="google-title">Studio Ariadine Ribeiro · Beira Rio</h2>
        <p class="google-addr">
          R. Guaracy, 135 — Beira Rio, Nova Venécia - ES (próximo ao Cidade Hotel).
        </p>
        <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 10px;">
          <a
            class="google-btn"
            style="margin-top: 0;"
            href="${MAPS_URL}"
            target="_blank"
            rel="noreferrer"
            data-track="google_maps_como_chegar"
          >
            Como chegar no Maps ↗
          </a>
          <a
            class="google-btn"
            style="margin-top: 0; border-color: rgba(246, 195, 68, 0.5); color: #F6C344;"
            href="${REVIEW_URL}"
            target="_blank"
            rel="noreferrer"
            data-track="google_deixar_avaliacao"
          >
            Deixar avaliação ★
          </a>
        </div>
      </section>

      <footer class="foot">
        <div class="foot-links">
          <a href="${INSTAGRAM_URL}" target="_blank" rel="noreferrer" data-track="instagram">
            Instagram @nutrilizi_
          </a>
          <a href="${primaryWa}" target="_blank" rel="noreferrer" data-track="whatsapp_rodape">
            (27) 99775-7163
          </a>
        </div>
        <p class="ethics">
          Dra. Eliziani de Andrade Ferreira de Sá · CRN 26103271 · Atendimento em conformidade com o Código de Ética do Nutricionista (CFN).
        </p>
      </footer>
    </main>
  </body>
</html>
`;

mkdirSync(outDir, {recursive: true});
writeFileSync(resolve(outDir, 'index.html'), html, 'utf-8');
console.log(`Página da bio gerada em dist/links/index.html (${html.length} bytes)`);
