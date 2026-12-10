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
      className="relative bg-paper py-20 sm:py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-4 sm:px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <div className="mx-auto max-w-[440px] overflow-hidden rounded-[28px] border border-sand-line bg-paper-2 shadow-[0_24px_60px_rgba(16,27,22,0.08)] lg:max-w-none">
            <div className="aspect-[2/3] overflow-hidden sm:aspect-[3/4]">
              <img
                src={about.image}
                alt={about.alt}
                width={682}
                height={1024}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <p className="font-mono text-label text-accent-text uppercase">{about.eyebrow}</p>
          <h2 id="sobre-title" className="mt-3 max-w-[18ch] font-sans text-display font-semibold text-ink">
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
              <div key={cred.label} className="rounded-[18px] bg-paper/75 p-4">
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
              className="rounded-full border border-ink/20 px-6 py-3.5 text-[0.9375rem] font-medium text-ink transition-colors duration-200 hover:border-ink/50"
            >
              Instagram {professional.instagram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
