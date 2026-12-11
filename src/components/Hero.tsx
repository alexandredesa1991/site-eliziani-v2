import {useEffect, useRef} from 'react';
import {hero} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {clamp} from '../lib/math';
import {onFrame, scrollToHash} from '../lib/scroll';

interface HeroProps {
  onOpenBooking: () => void;
}

/**
 * Natural photographic Hero integrated seamlessly onto #F2ECE2 paper.
 * Uses the wide 4:3 paper-lit photograph with calibrated #F2ECE2 outer margins
 * feathered smoothly into transparency — natural curly hair fusion with zero
 * chroma-key artifacts and zero color seam at any screen width.
 */
export function Hero({onOpenBooking}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let lastP = -1;
    return onFrame(() => {
      const el = sectionRef.current;
      const portrait = portraitRef.current;
      if (!el || !portrait) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const p = clamp(-rect.top / Math.max(1, rect.height));
      if (Math.abs(p - lastP) < 0.0002) return;
      lastP = p;

      if (window.innerWidth >= 1024) {
        portrait.style.transform = `translate3d(0, ${p * 26}px, 0)`;
      } else {
        portrait.style.transform = 'none';
      }
    });
  }, [reduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-stage="light"
      className="relative overflow-hidden bg-paper pt-[4.65rem] pb-12 sm:pt-24 sm:pb-16 lg:pt-20 lg:pb-0"
    >
      <div className="relative z-10 mx-auto grid max-w-[1380px] gap-4 px-4 sm:gap-6 sm:px-6 md:px-10 lg:min-h-[min(88svh,780px)] lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:gap-y-0">
        {/* 1. Eyebrow, headline & subtitle */}
        <div className="relative z-20 lg:col-span-6 lg:row-start-1 lg:self-end lg:pt-14">
          <div className="inline-flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <p className="font-mono text-[0.625rem] tracking-[0.12em] text-accent-text uppercase sm:text-label">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="mt-2 max-w-[15ch] font-sans text-[1.9rem] leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:mt-4 sm:text-[2.75rem] lg:mt-5 lg:text-hero">
            {hero.headlineBefore}
            <em className="serif-word text-accent-text">{hero.headlineSerif}</em>
            {hero.headlineAfter}
          </h1>

          <p className="mt-2.5 max-w-[46ch] text-[0.9rem] leading-[1.5] text-sage-muted sm:mt-4 sm:text-[1.025rem] lg:mt-6 lg:text-[1.125rem] lg:leading-[1.65]">
            {hero.subtitle}
          </p>
        </div>

        {/* 2. Natural paper-lit photograph (wide feathered margins dissolve invisibly into #F2ECE2) */}
        <div className="grid grid-cols-[1.32fr_0.88fr] items-stretch gap-3.5 sm:gap-5 lg:contents">
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-end">
            <div ref={portraitRef} className="relative w-full will-change-transform">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] lg:aspect-auto lg:overflow-visible lg:rounded-none">
                <img
                  src="./media/hero-paper.webp"
                  alt={hero.portrait.alt}
                  width={1152}
                  height={864}
                  fetchPriority="high"
                  decoding="async"
                  className="pointer-events-none size-full object-cover object-[50%_18%] select-none lg:h-auto lg:w-[164%] lg:max-w-none lg:-ml-[30%] lg:object-contain xl:w-[174%] xl:-ml-[34%]"
                />
              </div>
            </div>
          </div>

          {/* Mobile-only vertical credential card beside the full portrait */}
          <div className="flex flex-col justify-between rounded-[20px] border border-sand-line bg-paper-2 p-3.5 sm:p-5 lg:hidden">
            <dl className="space-y-3 sm:space-y-4">
              {hero.telemetry.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-sand-line/70 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <dt className="font-mono text-[0.58rem] tracking-[0.1em] text-accent-text uppercase sm:text-[0.65rem]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-[0.82rem] leading-tight font-semibold text-ink tabular-nums sm:text-[0.95rem]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-3 border-t border-sand-line/70 pt-2.5 text-[0.72rem] leading-snug text-sage-muted sm:text-[0.8rem]">
              {hero.portrait.captionTitle}
            </p>
          </div>
        </div>

        {/* 3. CTAs & desktop credential strip */}
        <div className="relative z-20 lg:col-span-6 lg:row-start-2 lg:self-start lg:pb-14">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 lg:mt-8">
            <button
              type="button"
              onClick={onOpenBooking}
              className="flex-1 cursor-pointer rounded-full bg-ink px-5 py-3 text-[0.875rem] font-semibold text-ivory transition-transform duration-200 hover:scale-[1.02] hover:bg-sage sm:flex-none sm:px-7 sm:py-3.5 sm:text-[0.9375rem]"
            >
              {hero.primaryCta}
            </button>

            <a
              href="#servicos"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash('#servicos');
              }}
              className="rounded-full border border-ink/20 bg-paper-2/80 px-4 py-3 text-[0.85rem] font-medium text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-paper-2 sm:px-6 sm:py-3.5 sm:text-[0.9375rem]"
            >
              Ver serviços
            </a>
          </div>

          <dl className="mt-10 hidden max-w-[36rem] grid-cols-3 gap-6 border-t border-sand-line pt-6 lg:grid">
            {hero.telemetry.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[0.65rem] tracking-[0.12em] text-sage-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[0.95rem] font-semibold text-ink tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 hidden font-mono text-[0.65rem] tracking-[0.12em] text-sage-muted uppercase lg:block">
            {hero.portrait.captionTitle}
          </p>
        </div>
      </div>
    </section>
  );
}
