import type {CSSProperties} from 'react';
import {services, servicesHeader} from '../content';
import {useReveals} from '../hooks/useReveals';

interface ServicesProps {
  onSelectService: (goal: string) => void;
}

export function Services({onSelectService}: ServicesProps) {
  const ref = useReveals<HTMLElement>();

  return (
    <section
      ref={ref}
      id="servicos"
      data-stage="light"
      aria-labelledby="servicos-title"
      className="relative bg-paper py-20 sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <div className="grid gap-6 md:grid-cols-12 md:items-end" data-reveal>
          <div className="md:col-span-8">
            <p className="font-mono text-label text-accent-text uppercase">{servicesHeader.eyebrow}</p>
            <h2 id="servicos-title" className="mt-3 max-w-[18ch] font-sans text-display font-semibold text-ink">
              {servicesHeader.headingBefore}
              <em className="serif-word text-accent-text">{servicesHeader.headingSerif}</em>
              {servicesHeader.headingAfter}
            </h2>
          </div>
          <p className="text-body text-sage-muted md:col-span-4 md:text-right">
            {servicesHeader.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-6">
          {services.map((pillar, i) => {
            // Top row: 2 wider featured cards (col-span-3); second row: 3 cards (col-span-2)
            const spanClass = i < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <article
                key={pillar.id}
                data-reveal
                style={{'--i': i} as CSSProperties}
                className={`${spanClass} flex flex-col justify-between rounded-[28px] border border-sand-line bg-paper-2 p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-label text-accent-text tabular-nums">
                      {pillar.number} / 0{services.length}
                    </span>
                    <span className="rounded-[4px] border border-sand-line bg-paper px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.1em] text-sage-muted uppercase">
                      {i < 2 ? 'Base clínica' : 'Acompanhamento'}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[1.4rem] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[0.72rem] tracking-[0.06em] text-accent-text uppercase">
                    {pillar.subtitle}
                  </p>

                  <p className="mt-4 text-[0.95rem] leading-relaxed text-sage-muted">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-sand-line/80 pt-5 text-[0.9rem] leading-snug text-ink/90">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(pillar.modalGoal)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-ivory"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
