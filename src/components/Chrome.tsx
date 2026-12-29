import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {buildWhatsAppUrl, ethics, navLinks, professional, seoGuides} from '../content';
import {onFrame, scrollToHash} from '../lib/scroll';

interface HeaderProps {
  onOpenBooking: () => void;
}

export function Header({onOpenBooking}: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Switch header surface smoothly when crossing dark/light stages without React re-renders.
  useEffect(() => {
    let lastDark: boolean | null = null;
    let lastScrolled: boolean | null = null;

    return onFrame(() => {
      const header = headerRef.current;
      if (!header) return;

      const scrolled = window.scrollY > 24;
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        header.dataset.scrolled = scrolled ? 'true' : 'false';
      }

      const darkSections = document.querySelectorAll<HTMLElement>('[data-stage="dark"]');
      const probeY = 40;
      let overDark = false;
      for (const sec of darkSections) {
        const r = sec.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) {
          overDark = true;
          break;
        }
      }
      if (overDark !== lastDark) {
        lastDark = overDark;
        header.dataset.dark = overDark ? 'true' : 'false';
      }
    });
  }, []);

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToHash(href);
  };

  return (
    <header
      ref={headerRef}
      data-dark="false"
      data-scrolled="false"
      className="group fixed inset-x-0 top-0 z-50 transition-colors duration-300"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 py-3.5 sm:px-6 md:px-10">
        <a
          href="#top"
          onClick={(e) => handleNav(e, '#top')}
          className="inline-flex items-center gap-2.5 rounded-full border border-transparent px-3 py-1.5 backdrop-blur-md transition-all duration-300 group-data-[dark=true]:bg-ink/70 group-data-[dark=true]:text-ivory group-data-[dark=false]:bg-paper/80 group-data-[dark=false]:text-ink group-data-[scrolled=true]:border-sand-line/70 group-data-[dark=true]:group-data-[scrolled=true]:border-ink-line"
        >
          <img
            src="./media/logo-mark-dark.png"
            alt=""
            width={183}
            height={128}
            aria-hidden="true"
            className="h-7 w-auto object-contain group-data-[dark=true]:hidden"
          />
          <img
            src="./media/logo-mark-light.png"
            alt=""
            width={183}
            height={128}
            aria-hidden="true"
            className="hidden h-7 w-auto object-contain group-data-[dark=true]:block"
          />
          <span className="text-[0.875rem] font-semibold tracking-[-0.02em]">
            {professional.shortName}
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md transition-colors duration-300 group-data-[dark=true]:border-ink-line group-data-[dark=true]:bg-ink/75 group-data-[dark=true]:text-ivory group-data-[dark=false]:border-sand-line/80 group-data-[dark=false]:bg-paper-2/85 group-data-[dark=false]:text-ink lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium opacity-80 transition-opacity duration-200 hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenBooking}
            className="cursor-pointer rounded-full bg-accent px-4 py-2 text-[0.8125rem] font-semibold text-ivory transition-transform duration-200 hover:scale-[1.02] hover:bg-accent-text sm:px-5"
          >
            Agendar consulta
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-200 group-data-[dark=true]:border-ink-line group-data-[dark=true]:bg-ink/80 group-data-[dark=true]:text-ivory group-data-[dark=false]:border-sand-line group-data-[dark=false]:bg-paper-2/90 group-data-[dark=false]:text-ink lg:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-4 mt-1 rounded-[24px] border border-sand-line bg-paper-2/98 p-4 shadow-xl backdrop-blur-md lg:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="rounded-xl px-3 py-2.5 text-[0.95rem] font-medium text-ink hover:bg-sand/60"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer data-stage="dark" className="relative overflow-hidden bg-ink text-ivory">
      <div className="mx-auto max-w-[1380px] border-t border-ink-line px-4 pt-14 pb-20 sm:px-6 md:px-10 md:pt-18 md:pb-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-label text-accent-light uppercase">{professional.crn}</p>
            <p className="mt-3 text-[1.125rem] font-semibold tracking-[-0.02em] text-ivory">
              {professional.fullName}
            </p>
            <p className="mt-2 max-w-[36ch] text-[0.9rem] leading-relaxed text-mist">
              {professional.role}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-label text-mist uppercase">Consultório</p>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-ivory/90">{professional.address}</p>
            <p className="mt-1 text-[0.85rem] text-mist">{professional.addressReference}</p>
            <a
              href={professional.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-label text-accent-light uppercase underline-offset-4 hover:underline"
            >
              Ver perfil e avaliações no Google ↗
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-label text-mist uppercase">Contato direto</p>
            <ul className="mt-3 space-y-2 text-[0.9rem]">
              <li>
                <a
                  href={buildWhatsAppUrl({rawMessage: professional.floatingMessage})}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ivory/90 transition-colors hover:text-accent-light"
                >
                  WhatsApp · {professional.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={professional.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ivory/90 transition-colors hover:text-accent-light"
                >
                  Instagram · {professional.instagram}
                </a>
              </li>
              <li className="text-[0.85rem] text-mist">{professional.scheduleNote}</li>
            </ul>
          </div>
        </div>

        <nav
          aria-label="Guias e especialidades"
          className="mt-10 border-t border-ink-line pt-7"
        >
          <p className="font-mono text-label text-mist uppercase">Guias &amp; Especialidades</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[0.875rem]">
            {seoGuides.map((guide) => (
              <li key={guide.href}>
                <a
                  href={guide.href}
                  className="text-ivory/85 transition-colors hover:text-accent-light"
                >
                  {guide.label} →
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Official brand signature */}
        <div className="mt-12 flex items-center justify-center border-t border-ink-line py-10 md:py-12">
          <img
            src="./media/logo-full-light.png"
            alt="Logotipo oficial Dra. Eliziani Andrade — Nutricionista"
            width={741}
            height={420}
            loading="lazy"
            decoding="async"
            className="h-24 w-auto object-contain opacity-95 select-none sm:h-28 md:h-32"
          />
        </div>

        <div className="grid gap-4 border-t border-ink-line pt-6 text-[0.78rem] leading-relaxed text-mist/80 md:grid-cols-2">
          <p>{ethics.cfn}</p>
          <p>{ethics.lgpd}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.6875rem] tracking-[0.1em] text-mist/60 uppercase">
          <span>
            © {new Date().getFullYear()} {professional.shortName} · {professional.city}
          </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash('#top');
            }}
            className="text-ivory/80 hover:text-accent-light"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
