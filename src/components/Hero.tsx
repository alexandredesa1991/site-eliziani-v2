import {useEffect, useRef} from 'react';
import {hero} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {clamp} from '../lib/math';
import {onFrame, scrollToHash} from '../lib/scroll';

interface HeroProps {
  onOpenBooking: () => void;
}

/**
 * Editorial opening on warm paper ground. At rest it frames Dra. Eliziani's
 * studio portrait beside the headline; as the visitor scrolls down toward the
 * dark gallery stage, the portrait subtly deepens inside its frame.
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

      img.style.transform = `translate3d(0, ${p * 26}px, 0) scale(${1 + p * 0.07})`;
      wrap.style.transform = `translate3d(0, ${p * -14}px, 0)`;
    });
  }, [reduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-stage="light"
      className="relative bg-paper pt-24 pb-16 sm:pt-28 md:pt-32 md:pb-24"
    >
      <div className="mx-auto grid max-w-[1380px] items-center gap-10 px-4 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Editorial copy column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            <p className="font-mono text-label text-accent-text uppercase">{hero.eyebrow}</p>
          </div>

          <h1 className="mt-5 max-w-[15ch] font-sans text-hero font-semibold text-ink">
            {hero.headlineBefore}
            <em className="serif-word text-accent-text">{hero.headlineSerif}</em>
            {hero.headlineAfter}
          </h1>

          <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-[1.65] text-sage-muted md:text-[1.125rem]">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="cursor-pointer rounded-full bg-ink px-7 py-3.5 text-[0.9375rem] font-semibold text-ivory transition-transform duration-200 hover:scale-[1.02] hover:bg-sage"
            >
              {hero.primaryCta}
            </button>

            <a
              href="#galeria"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash('#galeria');
              }}
              className="rounded-full border border-ink/20 bg-paper-2/70 px-6 py-3.5 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-paper-2"
            >
              {hero.secondaryCta}
            </a>
          </div>

          {/* Measured instrument-style credential strip */}
          <dl className="mt-10 grid max-w-[36rem] grid-cols-3 gap-4 border-t border-sand-line pt-6 sm:gap-6">
            {hero.telemetry.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[0.65rem] tracking-[0.12em] text-sage-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[0.875rem] font-semibold text-ink tabular-nums sm:text-[0.95rem]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Architectural portrait frame */}
        <div className="lg:col-span-5">
          <div ref={portraitWrapRef} className="relative mx-auto max-w-[460px] will-change-transform lg:max-w-none">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] border border-sand-line bg-sand shadow-[0_24px_60px_rgba(16,27,22,0.10)]">
              <img
                ref={portraitImgRef}
                src={hero.portrait.src}
                alt={hero.portrait.alt}
                width={682}
                height={1024}
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover object-top will-change-transform"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/60 via-ink/15 to-transparent" />

              <div className="absolute inset-x-4 bottom-4 rounded-[20px] border border-ivory/15 bg-ink/82 p-4 text-ivory backdrop-blur-md">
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
      </div>

      {/* Scroll cue bridging into the dark studio reel */}
      <div className="mx-auto mt-14 flex max-w-[1380px] items-center gap-5 px-4 sm:px-6 md:px-10">
        <span className="font-mono text-label text-accent-text uppercase">01 — 06</span>
        <span className="font-mono text-label text-sage-muted uppercase">
          Role para explorar o atendimento
        </span>
        <span className="h-px flex-1 bg-sand-line" aria-hidden="true" />
      </div>
    </section>
  );
}
