import type {CSSProperties} from 'react';
import {modalities, professional, webDietSpotlight} from '../content';
import {useReveals} from '../hooks/useReveals';

interface ModalitiesProps {
  onSelectModality: (modality: string) => void;
}

export function Modalities({onSelectModality}: ModalitiesProps) {
  const ref = useReveals<HTMLElement>();

  return (
    <section
      ref={ref}
      id="modalidades"
      data-stage="light"
      aria-labelledby="modalidades-title"
      className="relative bg-paper py-20 sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        {/* WebDiet editorial spotlight — seamless cutout + sunlit leaf shadow */}
        <div
          data-reveal
          className="relative grid overflow-hidden rounded-[28px] border border-sand-line bg-paper-2 md:grid-cols-12"
        >
          <img
            src="./media/leaf-shadow.webp"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1024}
            className="pointer-events-none absolute top-0 right-0 z-0 w-[75%] max-w-[540px] opacity-70 select-none md:w-[46%]"
          />

          <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 md:col-span-7 md:p-12">
            <p className="font-mono text-label text-accent-text uppercase">
              {webDietSpotlight.eyebrow}
            </p>
            <h2 className="mt-3 max-w-[20ch] font-sans text-[1.85rem] leading-[1.08] font-semibold tracking-[-0.025em] text-ink sm:text-[2.35rem]">
              {webDietSpotlight.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-body text-sage-muted">
              {webDietSpotlight.description}
            </p>

            <ul className="mt-6 space-y-3 border-t border-sand-line/80 pt-6">
              {webDietSpotlight.features.map((feat, i) => (
                <li key={feat} className="flex items-start gap-3 text-[0.95rem] text-ink">
                  <span className="font-mono text-label text-accent-text tabular-nums pt-0.5">
                    0{i + 1}
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 flex items-end justify-center px-6 pt-4 md:col-span-5 md:px-4 md:pt-8">
            <img
              src="./media/webdiet-cutout.webp"
              alt={webDietSpotlight.alt}
              width={742}
              height={995}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[340px] select-none drop-shadow-[0_16px_28px_rgba(43,38,30,0.14)] md:max-w-[400px]"
            />
          </div>
        </div>

        {/* Presencial vs. Online */}
        <div className="mt-20 md:mt-24">
          <div className="grid gap-4 md:grid-cols-12 md:items-end" data-reveal>
            <div className="md:col-span-8">
              <p className="font-mono text-label text-accent-text uppercase">
                {modalities.eyebrow}
              </p>
              <h2
                id="modalidades-title"
                className="mt-3 font-sans text-display font-semibold text-ink"
              >
                {modalities.headingBefore}
                <em className="serif-word text-accent-text">{modalities.headingSerif}</em>
                {modalities.headingAfter}
              </h2>
            </div>
            <p className="text-body text-sage-muted md:col-span-4 md:text-right">
              {modalities.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {modalities.cards.map((card, i) => (
              <article
                key={card.id}
                data-reveal
                style={{'--i': i} as CSSProperties}
                className="flex flex-col justify-between rounded-[28px] border border-sand-line bg-paper-2 p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-label text-accent-text uppercase">
                      {card.eyebrow}
                    </span>
                    <span className="rounded-full bg-sand px-3 py-1 font-mono text-[0.65rem] tracking-[0.08em] text-ink uppercase">
                      {card.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-body text-sage-muted">{card.description}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-sand-line/80 pt-6 text-[0.9375rem] text-ink/90">
                    {card.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectModality(card.modalModality)}
                    className="cursor-pointer rounded-full bg-ink px-6 py-3 text-[0.875rem] font-semibold text-ivory transition-colors duration-200 hover:bg-sage"
                  >
                    {card.ctaLabel} →
                  </button>

                  {card.showMapsLink && (
                    <a
                      href={professional.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-label text-accent-text uppercase underline-offset-4 hover:underline"
                    >
                      Abrir no mapa ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
