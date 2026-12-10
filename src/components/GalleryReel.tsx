import {useEffect, useRef} from 'react';
import {galleryFrames, galleryIntro} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {clamp, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';

/**
 * Sideways editorial reel adapted from SELENE's MissionLog.
 * Vertical scroll slides Dra. Eliziani's 6 real studio portraits across a focus
 * line while the stage is pinned; the active portrait stays sharp and full size,
 * neighbours dim back, and each photo drifts gently inside its frame.
 */

const SECTION_VH = 420;

export function GalleryReel() {
  const rootRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const cardRefs = useRef<HTMLLIElement[]>([]);
  const imgRefs = useRef<HTMLImageElement[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let lastP = -1;
    let lastVw = -1;

    return onFrame(() => {
      const root = rootRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!root || !viewport || !track) return;

      const {p, rect, vh} = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;

      const vw = window.innerWidth;
      if (Math.abs(p - lastP) < 0.00005 && vw === lastVw) return;
      lastP = p;
      lastVw = vw;

      const k = range(p, 0.04, 0.96);
      const padRight = vw >= 768 ? 64 : 24;
      const travel = Math.max(0, track.scrollWidth - viewport.clientWidth + padRight);
      track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;

      const vpRect = viewport.getBoundingClientRect();
      const focusX = vw >= 768 ? vpRect.left + vpRect.width * 0.42 : vw * 0.5;
      const rects = cardRefs.current.map((c) => c.getBoundingClientRect());

      let nearest = 0;
      let best = Infinity;

      rects.forEach((r, i) => {
        const card = cardRefs.current[i];
        const img = imgRefs.current[i];
        if (!card || !img) return;

        const off = (r.left + r.width / 2 - focusX) / Math.max(1, vpRect.width);
        const a = clamp(Math.abs(off) * 1.15);
        card.style.opacity = String(1 - a * 0.48);
        card.style.transform = reduced ? 'none' : `scale(${1 - a * 0.06})`;
        img.style.transform = reduced
          ? 'none'
          : `translate3d(${clamp(off, -1, 1) * -36}px, 0, 0) scale(1.12)`;

        if (Math.abs(off) < best) {
          best = Math.abs(off);
          nearest = i;
        }
      });

      if (barRef.current) barRef.current.style.transform = `scaleX(${k})`;
      if (countRef.current) countRef.current.textContent = String(nearest + 1).padStart(2, '0');
    });
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      id="galeria"
      data-stage="dark"
      aria-labelledby="galeria-title"
      className="relative bg-ink text-ivory"
      style={{height: `${SECTION_VH}svh`}}
    >
      <div className="sticky top-0 flex h-screen-s flex-col justify-center gap-4 overflow-hidden pt-[4.5rem] pb-14 sm:pt-20 md:flex-row md:items-center md:gap-0 md:pt-14 md:pb-0">
        <div className="relative z-20 shrink-0 bg-ink px-4 sm:px-6 md:w-[34vw] md:pl-[5vw] md:pr-8">
          <p className="font-mono text-label text-accent-light uppercase">{galleryIntro.eyebrow}</p>
          <h2
            id="galeria-title"
            className="mt-2 font-sans text-[1.6rem] leading-[1.08] font-semibold tracking-[-0.025em] text-ivory sm:text-[2rem] md:mt-3 md:text-display"
          >
            {galleryIntro.headingBefore}
            <em className="serif-word text-accent-light">{galleryIntro.headingSerif}</em>
            {galleryIntro.headingAfter}
          </h2>
          <p className="mt-4 max-w-[30ch] text-body text-mist max-md:hidden">{galleryIntro.body}</p>

          <div
            className="mt-3 flex items-center gap-4 font-mono text-label text-mist uppercase md:mt-8"
            aria-hidden="true"
          >
            <span className="tabular-nums">
              <span ref={countRef} className="text-ivory">
                01
              </span>{' '}
              / 0{galleryFrames.length}
            </span>
            <span className="relative h-px w-28 bg-ivory/15 sm:w-36">
              <span
                ref={barRef}
                className="absolute inset-0 origin-left bg-accent-light"
                style={{transform: 'scaleX(0)'}}
              />
            </span>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="relative mt-4 min-w-0 shrink-0 overflow-x-clip md:mt-0 md:flex-1"
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-ink to-transparent md:block"
            aria-hidden="true"
          />
          <ol
            ref={trackRef}
            className="flex w-max list-none gap-4 pl-4 will-change-transform sm:gap-5 sm:pl-6 md:gap-7 md:pl-8"
          >
            {galleryFrames.map((entry, i) => (
              <li
                key={entry.title}
                ref={(el) => {
                  if (el) cardRefs.current[i] = el;
                }}
                className="w-[66vw] shrink-0 origin-bottom sm:w-[44vw] md:w-[clamp(16rem,21vw,21rem)]"
              >
                <figure>
                  <div className="relative aspect-[3/4] max-h-[42svh] w-full overflow-hidden rounded-[6px] border border-ivory/10 bg-ink-2 sm:max-h-[48svh] md:max-h-none">
                    <img
                      ref={(el) => {
                        if (el) imgRefs.current[i] = el;
                      }}
                      src={entry.image}
                      alt={entry.alt}
                      width={682}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-[50%_18%] will-change-transform"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-[4px] bg-ink/78 px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.14em] text-ivory uppercase backdrop-blur-sm md:top-3 md:left-3 md:px-2.5 md:py-1 md:text-[0.625rem]">
                      {entry.tag}
                    </span>
                  </div>
                  <figcaption className="mt-3 flex gap-3 md:mt-4 md:gap-3.5">
                    <span className="font-mono text-label text-accent-light tabular-nums">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block text-[0.9rem] font-semibold tracking-[-0.01em] text-ivory md:text-[0.95rem]">
                        {entry.title}
                      </span>
                      <span className="mt-1 block text-[0.8rem] leading-[1.45] text-mist md:text-[0.85rem] md:leading-relaxed">
                        {entry.body}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
