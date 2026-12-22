import {useEffect, useState, type FormEvent} from 'react';
import {buildWhatsAppUrl, ethics, professional, scheduling, trackEvent} from '../content';
import {pauseScroll} from '../lib/scroll';

export interface BookingModalState {
  open: boolean;
  goal?: string;
  modality?: string;
}

interface BookingModalProps {
  state: BookingModalState;
  onClose: () => void;
}

export function BookingModal({state, onClose}: BookingModalProps) {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState<string>(scheduling.goals[0]);
  const [modality, setModality] = useState<string>(scheduling.modalities[0]);
  const [shift, setShift] = useState<string>(scheduling.shifts[3]);

  useEffect(() => {
    if (state.goal) setGoal(state.goal);
    if (state.modality) setModality(state.modality);
  }, [state.goal, state.modality]);

  useEffect(() => {
    pauseScroll(state.open);
    if (!state.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      pauseScroll(false);
    };
  }, [state.open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    trackEvent('whatsapp_booking_submit', {
      event_category: 'lead',
      source: 'booking_modal',
      service_goal: goal,
      modality,
    });
    const url = buildWhatsAppUrl({name, goal, modality, shift});
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  if (!state.open) {
    return (
      <a
        href={buildWhatsAppUrl({rawMessage: professional.floatingMessage})}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp com a Dra. Eliziani"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ink/92 px-4 py-2.5 text-[0.8125rem] font-semibold text-ivory shadow-[0_12px_32px_rgba(16,27,22,0.28)] backdrop-blur-md transition-transform duration-200 hover:scale-[1.03] sm:right-6 sm:bottom-6"
      >
        <span className="size-2 rounded-full bg-accent-light" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-booking-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90svh] w-full max-w-[540px] overflow-y-auto rounded-[28px] border border-sand-line bg-paper-2 p-6 text-ink shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-label text-accent-text uppercase">Pré-agendamento rápido</p>
            <h2
              id="modal-booking-title"
              className="mt-1.5 font-sans text-[1.55rem] leading-tight font-semibold tracking-[-0.02em] text-ink"
            >
              Consultar horários no WhatsApp
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de pré-agendamento"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-sand-line text-ink hover:bg-sand"
          >
            ✕
          </button>
        </div>

        <p className="mt-2.5 text-[0.9rem] leading-relaxed text-sage-muted">
          Escolha o serviço desejado para abrir o WhatsApp com sua mensagem pronta e consultarmos a
          disponibilidade.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="modal-name" className="block font-mono text-label text-sage-muted uppercase">
              Seu nome (opcional)
            </label>
            <input
              id="modal-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              className="mt-1.5 w-full rounded-2xl border border-sand-line bg-paper px-4 py-3 text-[0.95rem] text-ink placeholder:text-sage-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="modal-goal" className="block font-mono text-label text-sage-muted uppercase">
              Serviço ou protocolo
            </label>
            <select
              id="modal-goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-sand-line bg-paper px-4 py-3 text-[0.95rem] text-ink focus:border-accent focus:outline-none"
            >
              {scheduling.goals.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block font-mono text-label text-sage-muted uppercase">Modalidade</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {scheduling.modalities.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModality(m)}
                  className={`cursor-pointer rounded-full border px-3.5 py-2 text-[0.825rem] font-medium transition-colors ${
                    modality === m
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-sand-line bg-paper text-ink hover:border-ink/40'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-mono text-label text-sage-muted uppercase">
              Preferência de turno
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {scheduling.shifts.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShift(s)}
                  className={`cursor-pointer rounded-full border px-3.5 py-2 text-[0.825rem] font-medium transition-colors ${
                    shift === s
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-sand-line bg-paper text-ink hover:border-ink/40'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full cursor-pointer rounded-full bg-accent px-6 py-3.5 text-[0.95rem] font-semibold text-ivory transition-colors hover:bg-accent-text"
          >
            {scheduling.submitLabel} →
          </button>

          <p className="text-[0.76rem] leading-relaxed text-sage-muted">{ethics.lgpd}</p>
        </form>
      </div>
    </div>
  );
}
