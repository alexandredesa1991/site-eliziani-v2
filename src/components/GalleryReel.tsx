import {useEffect, useRef, useState} from 'react';
import {galleryFrames, galleryIntro} from '../content';
import {useReveals} from '../hooks/useReveals';

/**
 * Editorial dark-stage photo gallery with free horizontal swipe and arrow
 * navigation — never blocks or hijacks vertical page scrolling.
 */
export function GalleryReel() {
  const revealRef = useReveals<HTMLElement>();
  const scrollerRef = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => {
      const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
      setProgress(ratio);
      setActiveIndex(Math.round(ratio * (galleryFrames.length - 1)));
    };

    update();
    scroller.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => {
      scroller.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const stepBy = (dir: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const firstCard = scroller.firstElementChild as HTMLElement | null;
    const step = (firstCard?.offsetWidth ?? 320) + 24;
    scroller.scrollBy({left: dir * step, behavior: 'smooth'});
  };

  return (
    <section
      ref={revealRef}
      id="galeria"
      data-stage="dark"
      aria-labelledby="galeria-title"
      className="relative bg-ink py-16 text-ivory sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-reveal>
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

          <div className="flex items-center justify-between gap-5 md:justify-end">
            <div className="flex items-center gap-3.5 font-mono text-label text-mist uppercase">
              <span className="tabular-nums">
                <span className="text-ivory">{String(activeIndex + 1).padStart(2, '0')}</span> / 0
                {galleryFrames.length}
              </span>
              <span className="relative h-px w-24 bg-ivory/15 sm:w-28" aria-hidden="true">
                <span
                  className="absolute inset-0 origin-left bg-accent-light transition-transform duration-150"
                  style={{transform: `scaleX(${Math.max(1 / galleryFrames.length, progress)})`}}
                />
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Foto anterior"
                disabled={progress <= 0.01}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink-line bg-ink-2 text-ivory transition-colors hover:border-accent-light hover:text-accent-light disabled:cursor-default disabled:opacity-35"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Próxima foto"
                disabled={progress >= 0.99}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink-line bg-ink-2 text-ivory transition-colors hover:border-accent-light hover:text-accent-light disabled:cursor-default disabled:opacity-35"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Free horizontal scroll-snap gallery — zero vertical scroll blocking */}
      <div className="mt-10 md:mt-12">
        <ol
          ref={scrollerRef}
          className="flex snap-x snap-mandatory list-none gap-5 overflow-x-auto scroll-pl-4 px-4 pb-2 [scrollbar-width:none] sm:scroll-pl-6 sm:px-6 md:gap-7 md:scroll-pl-10 md:px-10 [&::-webkit-scrollbar]:hidden"
        >
          {galleryFrames.map((entry, i) => (
            <li
              key={entry.title}
              className="w-[78vw] shrink-0 snap-start sm:w-[48vw] md:w-[clamp(18rem,25vw,23rem)]"
            >
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[12px] border border-ivory/10 bg-ink-2">
                  <img
                    src={entry.image}
                    alt={entry.alt}
                    width={682}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-[50%_18%] transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-[4px] bg-ink/80 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-ivory uppercase backdrop-blur-sm">
                    {entry.tag}
                  </span>
                </div>
                <figcaption className="mt-4 flex gap-3.5">
                  <span className="font-mono text-label text-accent-light tabular-nums">
                    0{i + 1}
                  </span>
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
          ))}
        </ol>

        <p className="mx-auto mt-4 max-w-[1380px] px-4 font-mono text-[0.65rem] tracking-[0.12em] text-mist/65 uppercase sm:px-6 md:hidden">
          Deslize para o lado para ver todas as fotos →
        </p>
      </div>
    </section>
  );
}
