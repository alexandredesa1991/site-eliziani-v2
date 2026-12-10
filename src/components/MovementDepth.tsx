import {useEffect, useRef} from 'react';
import {useFitText} from '../hooks/useFitText';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {useReveals} from '../hooks/useReveals';
import {clamp} from '../lib/math';
import {onFrame} from '../lib/scroll';

interface MovementDepthProps {
  onOpenBooking: () => void;
}

/**
 * 3D Depth-Mask editorial showcase: giant measured display typography sits
 * behind Dra. Eliziani's transparent studio cutout while both layers drift at
 * distinct scroll speeds in the single rAF loop — zero scroll trapping.
 */
export function MovementDepth({onOpenBooking}: MovementDepthProps) {
  const revealRef = useReveals<HTMLElement>();
  const sectionRef = useRef<HTMLElement>(null);
  const wordRef = useFitText<HTMLSpanElement>();
  const bgTypeRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let lastP = -1;

    return onFrame(() => {
      const el = sectionRef.current;
      const bgType = bgTypeRef.current;
      const cutout = cutoutRef.current;
      if (!el || !bgType || !cutout) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -80 || rect.top > vh + 80) return;

      // Normalized 0..1 progress as the section travels across the viewport
      const p = clamp((vh - rect.top) / (vh + rect.height));
      if (Math.abs(p - lastP) < 0.0002) return;
      lastP = p;

      const centered = p - 0.5; // -0.5 -> +0.5
      // Background giant type moves subtly slower/downward while foreground cutout lifts
      bgType.style.transform = `translate3d(0, ${centered * 56}px, 0)`;
      cutout.style.transform = `translate3d(0, ${centered * -34}px, 0)`;
    });
  }, [reduced]);

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    revealRef.current = el;
  };

  return (
    <section
      ref={setRefs}
      aria-labelledby="movimento-title"
      data-stage="light"
      className="relative overflow-hidden border-y border-sand-line/70 bg-sand py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        {/* Top subtle editorial bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 font-mono text-[0.65rem] tracking-[0.14em] text-sage-muted uppercase"
          data-reveal
        >
          <span>Nutrição Estética &amp; Esportiva</span>
          <span className="text-accent-text">Saúde da Mulher · Performance</span>
        </div>

        {/* Layered 3D depth stage */}
        <div className="relative mt-8 flex flex-col items-center md:mt-6">
          {/* Layer 1 (BACK): Giant edge-to-edge measured typography behind Dra. Eliziani */}
          <div
            ref={bgTypeRef}
            aria-hidden="true"
            className="pointer-events-none relative z-10 w-full select-none will-change-transform"
          >
            <span
              ref={wordRef}
              className="inline-block whitespace-nowrap font-sans font-bold leading-[0.86] tracking-[-0.04em] text-sage/32"
            >
              MOVIMENTO
            </span>
            <div className="flex justify-end pr-1 sm:pr-4 md:pr-8">
              <span className="-mt-2 font-serif text-[clamp(3.2rem,11vw,9.5rem)] leading-[0.82] italic text-sage/42 sm:-mt-4 md:-mt-6">
                real
              </span>
            </div>
          </div>

          {/* Layer 2 + 3 (FRONT): Transparent studio cutout overlapping IN FRONT of the giant letters */}
          <div
            ref={cutoutRef}
            className="relative z-20 -mt-[24%] w-[78%] max-w-[330px] will-change-transform sm:-mt-[22%] sm:w-[58%] sm:max-w-[390px] md:-mt-[21%] md:w-[40%] md:max-w-[440px]"
          >
            {/* Soft floor ambient shadow grounding the cutout on the warm stone */}
            <div
              className="pointer-events-none absolute inset-x-[12%] bottom-[1%] h-7 rounded-full blur-xl"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(16, 27, 22, 0.24) 0%, rgba(16, 27, 22, 0) 72%)',
              }}
              aria-hidden="true"
            />
            <img
              src="./media/esportiva-cutout.webp"
              alt="Dra. Eliziani Andrade em ensaio de nutrição estética e esportiva"
              width={616}
              height={907}
              loading="lazy"
              decoding="async"
              className="relative z-10 h-auto w-full select-none drop-shadow-[0_18px_28px_rgba(16,27,22,0.12)]"
            />
          </div>

          {/* Bottom-left editorial copy + CTA (clear of bottom-right floating WhatsApp pill) */}
          <div
            data-reveal
            className="relative z-30 mt-8 flex w-full flex-col items-start gap-5 border-t border-sand-line pt-6 md:mt-2"
          >
            <div className="max-w-[36rem]">
              <p className="font-mono text-label text-accent-text uppercase">
                Movimento real · Sem extremos
              </p>
              <h2
                id="movimento-title"
                className="mt-2 font-sans text-[1.5rem] leading-[1.15] font-semibold tracking-[-0.02em] text-ink sm:text-[1.85rem]"
              >
                Energia, composição corporal e performance alinhadas à sua rotina.
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="cursor-pointer rounded-full bg-ink px-7 py-3.5 text-[0.9rem] font-semibold text-ivory transition-transform duration-200 hover:scale-[1.02] hover:bg-sage"
            >
              Agendar consulta →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
