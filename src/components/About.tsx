import {about, buildWhatsAppUrl, professional} from '../content';
import {useReveals} from '../hooks/useReveals';

export function About() {
  const ref = useReveals<HTMLElement>();

  return (
    <section
      ref={ref}
      id="sobre"
      data-stage="light"
      aria-labelledby="sobre-title"
      className="relative overflow-hidden bg-sand pt-20 pb-0 sm:pt-24 lg:pt-24"
    >
      <div className="relative z-10 mx-auto grid max-w-[1380px] items-end gap-8 px-4 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Natural photographic sand-lit portrait — zero chroma-key edges, seamless blend */}
        <div className="order-2 flex justify-center lg:order-1 lg:col-span-5" data-reveal>
          <img
            src="./media/sobre-sand.webp"
            alt={about.alt}
            width={1152}
            height={864}
            loading="lazy"
            decoding="async"
            className="pointer-events-none h-auto w-[124%] max-w-[540px] select-none lg:w-[168%] lg:max-w-none lg:-ml-[14%] xl:w-[176%] xl:-ml-[16%]"
          />
        </div>

        <div className="relative z-20 order-1 pb-2 lg:order-2 lg:col-span-7 lg:self-center lg:pb-24" data-reveal>
          <p className="font-mono text-label text-accent-text uppercase">{about.eyebrow}</p>
          <h2
            id="sobre-title"
            className="mt-3 max-w-[18ch] font-sans text-display font-semibold text-ink"
          >
            {about.headingBefore}
            <em className="serif-word text-accent-text">{about.headingSerif}</em>
            {about.headingAfter}
          </h2>

          <blockquote className="mt-7 border-l-2 border-accent pl-5 font-serif text-[1.45rem] leading-[1.35] italic text-ink sm:text-[1.7rem]">
            {about.quote}
          </blockquote>

          <div className="mt-6 space-y-4 text-body text-sage-muted">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-8 grid gap-4 border-t border-sand-line pt-7 sm:grid-cols-2">
            {about.credentials.map((cred) => (
              <div key={cred.label} className="rounded-[18px] bg-paper/80 p-4">
                <dt className="font-mono text-[0.65rem] tracking-[0.12em] text-accent-text uppercase">
                  {cred.label}
                </dt>
                <dd className="mt-1 text-[0.925rem] font-semibold text-ink">{cred.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl({rawMessage: professional.floatingMessage})}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-ink px-7 py-3.5 text-[0.9375rem] font-semibold text-ivory transition-colors duration-200 hover:bg-sage"
            >
              {about.ctaLabel} →
            </a>
            <a
              href={professional.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink/20 bg-paper/50 px-6 py-3.5 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:border-ink/50"
            >
              Instagram {professional.instagram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
