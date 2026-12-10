import {useEffect, useRef} from 'react';
import {hero} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {clamp} from '../lib/math';
import {onFrame, scrollToHash} from '../lib/scroll';

interface HeroProps {
  onOpenBooking: () => void;
}

/**
 * Editorial opening on warm paper ground.
 * Mobile: headline, subtitle, portrait and primary CTA all fit above the fold.
 * Desktop: classic two-column editorial split with subtle scroll-driven depth.
 */
export function Hero({onOpenBooking}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let lastP = -1;
    return onFrame(() => {
      const el = sectionRef.current;
      const img = portraitImgRef.current;
      const wrap = portraitWrapRef.current;
      if (!el || !img || !wrap) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const p = clamp(-rect.top / Math.max(1, rect.height));
      if (Math.abs(p - lastP) < 0.0002) return;
      lastP = p;

      img.style.transform = `translate3d(0, ${p * 24}px, 0) scale(${1 + p * 0.06})`;
      wrap.style.transform = window.innerWidth >= 1024 ? `translate3d(0, ${p * -14}px, 0)` : 'none';
    });
  }, [reduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-stage="light"
      className="relative bg-paper pt-[4.75rem] pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto grid max-w-[1380px] gap-4 px-4 sm:gap-6 sm:px-6 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:gap-y-0">
        {/* 1. Eyebrow, headline & subtitle */}
        <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
          <div className="inline-flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <p className="font-mono text-[0.625rem] tracking-[0.12em] text-accent-text uppercase sm:text-label">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="mt-2.5 max-w-[15ch] font-sans text-[1.95rem] leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:mt-4 sm:text-[2.75rem] lg:mt-5 lg:text-hero">
            {hero.headlineBefore}
            <em className="serif-word text-accent-text">{hero.headlineSerif}</em>
            {hero.headlineAfter}
          </h1>

          <p className="mt-3 max-w-[46ch] text-[0.925rem] leading-[1.55] text-sage-muted sm:mt-4 sm:text-[1.025rem] lg:mt-6 lg:text-[1.125rem] lg:leading-[1.65]">
            {hero.subtitle}
          </p>
        </div>

        {/* 2. Portrait frame — fits cleanly in first mobile viewport, spans right column on desktop */}
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2">
          <div
            ref={portraitWrapRef}
            className="relative mx-auto w-full max-w-[460px] will-change-transform lg:max-w-none"
          >
            <div className="relative h-[32svh] min-h-[215px] max-h-[300px] overflow-hidden rounded-[22px] border border-sand-line bg-sand shadow-[0_20px_50px_rgba(16,27,22,0.10)] sm:h-[38svh] sm:max-h-[360px] lg:aspect-[3/4] lg:h-auto lg:max-h-none lg:rounded-[28px]">
              <img
                ref={portraitImgRef}
                src={hero.portrait.src}
                alt={hero.portrait.alt}
                width={682}
                height={1024}
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover object-[50%_26%] will-change-transform lg:object-top"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-36 bg-gradient-to-t from-ink/60 via-ink/15 to-transparent lg:block" />

              <div className="absolute inset-x-4 bottom-4 hidden rounded-[20px] border border-ivory/15 bg-ink/82 p-4 text-ivory backdrop-blur-md lg:block">
                <p className="font-mono text-[0.625rem] tracking-[0.14em] text-accent-light uppercase">
                  {hero.portrait.captionTitle}
                </p>
                <p className="mt-1 text-[0.85rem] leading-snug text-ivory/85">
                  {hero.portrait.captionBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. CTAs & credential strip */}
        <div className="lg:col-span-7 lg:row-start-2 lg:self-start">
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
              className="rounded-full border border-ink/20 bg-paper-2/75 px-4 py-3 text-[0.85rem] font-medium text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-paper-2 sm:px-6 sm:py-3.5 sm:text-[0.9375rem]"
            >
              Ver serviços
            </a>
          </div>

          <dl className="mt-5 grid max-w-[36rem] grid-cols-3 gap-3 border-t border-sand-line pt-4 sm:mt-7 sm:gap-6 sm:pt-5 lg:mt-10 lg:pt-6">
            {hero.telemetry.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[0.6rem] tracking-[0.1em] text-sage-muted uppercase sm:text-[0.65rem] sm:tracking-[0.12em]">
                  {item.label}
                </dt>
                <dd className="mt-0.5 text-[0.8125rem] font-semibold text-ink tabular-nums sm:mt-1 sm:text-[0.95rem]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Scroll cue bridging into the dark studio gallery */}
      <div className="mx-auto mt-10 hidden max-w-[1380px] items-center gap-5 px-4 sm:px-6 md:px-10 lg:mt-14 lg:flex">
        <span className="font-mono text-label text-accent-text uppercase">01 — 06</span>
        <span className="font-mono text-label text-sage-muted uppercase">
          Explore o atendimento na prática
        </span>
        <span className="h-px flex-1 bg-sand-line" aria-hidden="true" />
      </div>
    </section>
  );
}
