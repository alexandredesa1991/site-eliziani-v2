import {useEffect, useRef} from 'react';
import {galleryFrames, galleryIntro} from '../content';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {useReveals} from '../hooks/useReveals';
import {onFrame} from '../lib/scroll';

/**
 * Continuous, silky-smooth editorial marquee gallery driven by the page's
 * single rAF loop. Gently decelerates to a pause on hover, supports natural
 * horizontal touch swipe without ever interfering with vertical scrolling,
 * and falls back to a static scrollable strip under prefers-reduced-motion.
 */
export function GalleryReel() {
  const revealRef = useReveals<HTMLElement>();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLOListElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  // Mutable refs for zero-rerender 60fps glide + gentle hover/touch interaction
  const hoverRef = useRef(false);
  const draggingRef = useRef(false);
  const offsetRef = useRef(0);

  useEffect(() => {
    if (reduced) return;

    let lastTime = 0;
    let currentSpeed = 0;
    let lastCount = -1;

    return onFrame((time) => {
      const section = sectionRef.current;
      const track = trackRef.current;
      const group = firstGroupRef.current;
      if (!section || !track || !group) return;

      const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 0.016;
      lastTime = time;

      const rect = section.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

      const loopWidth = group.offsetWidth;
      if (loopWidth <= 0) return;

      const baseSpeed = window.innerWidth >= 768 ? 42 : 34; // px/sec — calm editorial glide
      const targetSpeed = hoverRef.current || draggingRef.current ? 0 : baseSpeed;
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 6);

      offsetRef.current += currentSpeed * dt;
      offsetRef.current = ((offsetRef.current % loopWidth) + loopWidth) % loopWidth;

      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;

      const ratio = offsetRef.current / loopWidth;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.06, ratio)})`;
      }

      const idx =
        Math.floor(
          (((offsetRef.current + loopWidth / (galleryFrames.length * 2)) % loopWidth) / loopWidth) *
            galleryFrames.length,
        ) % galleryFrames.length;
      if (idx !== lastCount && countRef.current) {
        lastCount = idx;
        countRef.current.textContent = String(idx + 1).padStart(2, '0');
      }
    });
  }, [reduced]);

  // Horizontal touch drag that never blocks vertical page scrolling
  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    if (!track) return;

    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let axis: 'none' | 'x' | 'y' = 'none';

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      startX = lastX = t.clientX;
      startY = t.clientY;
      axis = 'none';
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      if (axis === 'none') {
        const dx = Math.abs(t.clientX - startX);
        const dy = Math.abs(t.clientY - startY);
        if (dx > 8 || dy > 8) {
          axis = dx > dy ? 'x' : 'y';
          if (axis === 'x') draggingRef.current = true;
        }
      }
      if (axis === 'x') {
        const delta = t.clientX - lastX;
        lastX = t.clientX;
        offsetRef.current -= delta;
      }
    };

    const onTouchEnd = () => {
      draggingRef.current = false;
      axis = 'none';
    };

    track.addEventListener('touchstart', onTouchStart, {passive: true});
    track.addEventListener('touchmove', onTouchMove, {passive: true});
    track.addEventListener('touchend', onTouchEnd, {passive: true});
    track.addEventListener('touchcancel', onTouchEnd, {passive: true});

    return () => {
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('touchmove', onTouchMove);
      track.removeEventListener('touchend', onTouchEnd);
      track.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [reduced]);

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    revealRef.current = el;
  };

  const renderCards = (duplicate: boolean) =>
    galleryFrames.map((entry, i) => (
      <li
        key={`${duplicate ? 'dup-' : ''}${entry.title}`}
        className="w-[72vw] shrink-0 sm:w-[44vw] md:w-[clamp(17.5rem,23vw,22rem)]"
      >
        <figure>
          <div className="relative aspect-[3/4] overflow-hidden rounded-[12px] border border-ivory/10 bg-ink-2">
            <img
              src={entry.image}
              alt={duplicate ? '' : entry.alt}
              width={682}
              height={1024}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="size-full object-cover object-[50%_18%] transition-transform duration-500 hover:scale-[1.03] select-none"
            />
            <span className="absolute top-3 left-3 rounded-[4px] bg-ink/80 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-ivory uppercase backdrop-blur-sm">
              {entry.tag}
            </span>
          </div>
          <figcaption className="mt-4 flex gap-3.5">
            <span className="font-mono text-label text-accent-light tabular-nums">0{i + 1}</span>
            <span>
              <span className="block text-[0.95rem] font-semibold tracking-[-0.01em] text-ivory">
                {entry.title}
              </span>
              <span className="mt-1 block text-[0.85rem] leading-relaxed text-mist">
                {entry.body}
              </span>
            </span>
          </figcaption>
        </figure>
      </li>
    ));

  return (
    <section
      ref={setRefs}
      id="galeria"
      data-stage="dark"
      aria-labelledby="galeria-title"
      className="relative bg-ink py-16 text-ivory sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between" data-reveal>
          <div className="max-w-[44rem]">
            <p className="font-mono text-label text-accent-light uppercase">
              {galleryIntro.eyebrow}
            </p>
            <h2
              id="galeria-title"
              className="mt-3 font-sans text-display font-semibold text-ivory"
            >
              {galleryIntro.headingBefore}
              <em className="serif-word text-accent-light">{galleryIntro.headingSerif}</em>
              {galleryIntro.headingAfter}
            </h2>
            <p className="mt-3 max-w-[48ch] text-body text-mist">{galleryIntro.body}</p>
          </div>

          <div
            className="flex items-center gap-3.5 font-mono text-label text-mist uppercase"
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
                style={{transform: 'scaleX(0.16)'}}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Continuous seamless marquee viewport */}
      <div
        className={`relative mt-10 md:mt-12 ${
          reduced
            ? 'overflow-x-auto px-4 sm:px-6 md:px-10'
            : 'overflow-x-clip'
        }`}
        onMouseEnter={() => {
          hoverRef.current = true;
        }}
        onMouseLeave={() => {
          hoverRef.current = false;
        }}
      >
        {!reduced && (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-ink to-transparent md:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-ink to-transparent md:block"
              aria-hidden="true"
            />
          </>
        )}

        <div ref={trackRef} className="flex w-max will-change-transform">
          <ol
            ref={firstGroupRef}
            className="flex list-none gap-5 pr-5 md:gap-7 md:pr-7"
          >
            {renderCards(false)}
          </ol>

          {!reduced && (
            <ol
              aria-hidden="true"
              className="flex list-none gap-5 pr-5 md:gap-7 md:pr-7"
            >
              {renderCards(true)}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
