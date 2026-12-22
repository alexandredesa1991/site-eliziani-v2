import {useState, type FormEvent} from 'react';
import {buildWhatsAppUrl, ethics, faqSection, scheduling, trackEvent} from '../content';
import {useReveals} from '../hooks/useReveals';

export function FaqAndReserve() {
  const ref = useReveals<HTMLElement>();
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [name, setName] = useState('');
  const [goal, setGoal] = useState<string>(scheduling.goals[0]);
  const [modality, setModality] = useState<string>(scheduling.modalities[0]);
  const [shift, setShift] = useState<string>(scheduling.shifts[3]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    trackEvent('whatsapp_booking_submit', {
      event_category: 'lead',
      source: 'reserve_section',
      service_goal: goal,
      modality,
    });
    const url = buildWhatsAppUrl({name, goal, modality, shift});
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      ref={ref}
      id="faq"
      data-stage="dark"
      aria-labelledby="faq-title"
      className="relative bg-ink py-20 text-ivory sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        {/* FAQ block */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="font-mono text-label text-accent-light uppercase">{faqSection.eyebrow}</p>
            <h2 id="faq-title" className="mt-3 font-sans text-display font-semibold text-ivory">
              {faqSection.headingBefore}
              <em className="serif-word text-accent-light">{faqSection.headingSerif}</em>
              {faqSection.headingAfter}
            </h2>
            <p className="mt-4 max-w-[34ch] text-body text-mist">{faqSection.subtitle}</p>
          </div>

          <div className="divide-y divide-ink-line border-y border-ink-line lg:col-span-7" data-reveal>
            {faqSection.items.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ivory sm:text-[1.15rem]">
                      {item.question}
                    </span>
                    <span
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-line font-mono text-sm text-accent-light"
                      aria-hidden="true"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-8 text-[0.95rem] leading-relaxed text-mist">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Direct WhatsApp Pre-Scheduling Form (SELENE Reserve pattern) */}
        <div
          id="agendar"
          data-reveal
          className="mt-20 rounded-[28px] border border-ink-line bg-ink-2 p-7 sm:p-10 md:mt-28 md:p-14"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-label text-accent-light uppercase">
                {scheduling.eyebrow}
              </p>
              <h2 className="mt-3 font-sans text-display font-semibold text-ivory">
                {scheduling.headingBefore}
                <em className="serif-word text-accent-light">{scheduling.headingSerif}</em>
                {scheduling.headingAfter}
              </h2>
              <p className="mt-4 max-w-[38ch] text-body text-mist">{scheduling.subtitle}</p>

              <p className="mt-8 border-t border-ink-line pt-5 text-[0.8125rem] leading-relaxed text-mist/80">
                {ethics.lgpd}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
              <div>
                <label
                  htmlFor="reserve-name"
                  className="block font-mono text-label text-mist uppercase"
                >
                  Seu nome (opcional)
                </label>
                <input
                  id="reserve-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Como você prefere ser chamado(a)?"
                  className="mt-2 w-full rounded-2xl border border-ink-line bg-ink px-4 py-3 text-[0.95rem] text-ivory placeholder:text-mist/50 focus:border-accent-light focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reserve-goal"
                  className="block font-mono text-label text-mist uppercase"
                >
                  Serviço ou protocolo de interesse
                </label>
                <select
                  id="reserve-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-ink-line bg-ink px-4 py-3 text-[0.95rem] text-ivory focus:border-accent-light focus:outline-none"
                >
                  {scheduling.goals.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <fieldset>
                  <legend className="font-mono text-label text-mist uppercase">Modalidade</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {scheduling.modalities.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setModality(m)}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-[0.825rem] font-medium transition-colors ${
                          modality === m
                            ? 'border-accent-light bg-accent text-ivory'
                            : 'border-ink-line bg-ink text-mist hover:border-ivory/35 hover:text-ivory'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="font-mono text-label text-mist uppercase">
                    Preferência de turno
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {scheduling.shifts.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setShift(s)}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-[0.825rem] font-medium transition-colors ${
                          shift === s
                            ? 'border-accent-light bg-accent text-ivory'
                            : 'border-ink-line bg-ink text-mist hover:border-ivory/35 hover:text-ivory'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-accent px-8 py-4 text-[0.95rem] font-semibold text-ivory transition-colors duration-200 hover:bg-accent-text sm:w-auto"
                >
                  {scheduling.submitLabel} →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
