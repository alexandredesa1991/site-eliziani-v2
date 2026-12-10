import {useEffect, useRef, useState} from 'react';
import {journey} from '../content';
import {clamp, easeOutCubic, pinProgress, range} from '../lib/math';
import {onFrame} from '../lib/scroll';

/**
 * Four-stage consultation journey drawn live as the visitor scrolls, adapted
 * directly from SELENE's Trajectory pattern. One rAF callback inks each leg
 * in sequence via strokeDashoffset and drives the rider along getPointAtLength().
 */

const SECTION_VH = 220;
const WINDOW = [0.05, 0.90] as const;

const NODES = [
  {x: 110, y: 245, label: '01 · ESCUTA'},
  {x: 410, y: 120, label: '02 · PLANO'},
  {x: 755, y: 270, label: '03 · WEBDIET'},
  {x: 1085, y: 135, label: '04 · EVOLUÇÃO'},
] as const;

const LEGS = [
  // Leg 0: arrival arc into node 1 (Escuta & Avaliação)
  `M 30 295 C 55 280, 82 262, ${NODES[0].x} ${NODES[0].y} C 195 200, 290 120, ${NODES[1].x - 16} ${NODES[1].y}`,
  // Leg 1: Plano Possível -> WebDiet
  `M ${NODES[1].x} ${NODES[1].y} C 525 120, 625 270, ${NODES[2].x - 12} ${NODES[2].y}`,
  // Leg 2: WebDiet -> Evolução Contínua
  `M ${NODES[2].x} ${NODES[2].y} C 875 270, 965 135, ${NODES[3].x} ${NODES[3].y}`,
  // Leg 3: Continuidade sustentável (gentle ongoing horizon curve)
  `M ${NODES[3].x} ${NODES[3].y} C 1125 135, 1155 112, 1180 96`,
] as const;

export function Journey() {
  const rootRef = useRef<HTMLElement>(null);
  const legRefs = useRef<SVGPathElement[]>([]);
  const riderRef = useRef<SVGGElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let lastP = -1;
    let current = 0;

    return onFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      const {p, rect, vh} = pinProgress(root);
      if (rect.bottom < 0 || rect.top > vh) return;
      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const u = range(p, ...WINDOW) * LEGS.length;
      const s = clamp(Math.floor(u), 0, LEGS.length - 1);
      if (s !== current) {
        current = s;
        setStep(s);
      }

      legRefs.current.forEach((path, i) => {
        const k = easeOutCubic(clamp(u - i));
        path.style.strokeDashoffset = String(1 - k);
        if (i === s && riderRef.current) {
          const pt = path.getPointAtLength(path.getTotalLength() * k);
          riderRef.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        }
      });

      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(range(p, ...WINDOW) * 100)}%`;
      }
    });
  }, []);

  const active = journey.steps[step];

  return (
    <section
      ref={rootRef}
      id="jornada"
      data-stage="dark"
      aria-labelledby="jornada-title"
      className="relative bg-ink text-ivory"
      style={{height: `${SECTION_VH}svh`}}
    >
      <div className="sticky top-0 flex h-screen-s flex-col justify-between overflow-hidden px-4 pt-20 pb-8 sm:px-6 md:px-[6vw] md:pt-24 md:pb-10">
        {/* Top heading & live progress readout */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-label text-accent-light uppercase">{journey.eyebrow}</p>
            <h2
              id="jornada-title"
              className="mt-2.5 max-w-[22ch] font-sans text-display font-semibold text-ivory"
            >
              {journey.headingBefore}
              <em className="serif-word text-accent-light">{journey.headingSerif}</em>
              {journey.headingAfter}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <p className="font-mono text-label text-mist uppercase" aria-live="off">
              Jornada da consulta{' '}
              <span ref={pctRef} className="ml-2 text-ivory tabular-nums">
                0%
              </span>
            </p>
            <div className="flex gap-1.5" aria-hidden="true">
              {journey.steps.map((s, i) => (
                <span
                  key={s.code}
                  className={`h-1 w-9 rounded-full transition-colors duration-300 ${
                    i <= step ? 'bg-accent-light' : 'bg-ivory/15'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Organic drawn SVG path */}
        <div className="relative flex min-h-0 flex-1 items-center py-4">
          <svg
            viewBox="0 0 1200 380"
            className="h-auto max-h-full w-full"
            role="img"
            aria-label="Trajetória da consulta nutricional desenhada em quatro etapas: Escuta e Avaliação, Plano Possível, Acesso ao WebDiet e Evolução Contínua."
          >
            {/* Subtle editorial grid hairlines */}
            <g stroke="#F5F0E8" strokeOpacity="0.06" strokeWidth="1">
              <line x1="0" y1="120" x2="1200" y2="120" />
              <line x1="0" y1="245" x2="1200" y2="245" />
              {NODES.map((n) => (
                <line key={n.label} x1={n.x} y1="45" x2={n.x} y2="335" strokeDasharray="3 6" />
              ))}
            </g>

            {/* Ghost route beneath */}
            {LEGS.map((d, i) => (
              <path
                key={`ghost-${i}`}
                d={d}
                fill="none"
                stroke="#F5F0E8"
                strokeOpacity="0.14"
                strokeWidth="2.5"
                strokeDasharray="4 7"
              />
            ))}

            {/* Inked route driven by scroll */}
            {LEGS.map((d, i) => (
              <path
                key={`leg-${i}`}
                ref={(el) => {
                  if (el) legRefs.current[i] = el;
                }}
                d={d}
                pathLength={1}
                fill="none"
                stroke={i === 2 ? '#E09164' : '#F5F0E8'}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="1 1"
                strokeDashoffset="1"
              />
            ))}

            {/* Milestone rings & labels */}
            {NODES.map((node, i) => {
              const reached = i <= step;
              const labelY = node.y < 180 ? node.y - 34 : node.y + 48;
              return (
                <g key={node.label}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={reached ? 20 : 14}
                    fill={reached ? '#E09164' : '#17251F'}
                    fillOpacity={reached ? 0.2 : 1}
                    stroke={reached ? '#E09164' : '#354C41'}
                    strokeWidth="2"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="5.5"
                    fill={reached ? '#F5F0E8' : '#7B9085'}
                  />
                  <text
                    x={node.x}
                    y={labelY}
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="17"
                    fontWeight="500"
                    letterSpacing="2"
                    fill={reached ? '#F5F0E8' : '#8FA197'}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            {/* Rider moving live along the active leg */}
            <g ref={riderRef} transform="translate(30 295)">
              <circle r="17" fill="#E09164" opacity="0.3" />
              <circle r="6.5" fill="#F5F0E8" />
            </g>
          </svg>
        </div>

        {/* Active step readout bar */}
        <div className="grid gap-4 border-t border-ink-line pt-5 pb-8 md:grid-cols-[13rem_1fr] md:items-end md:gap-10 md:pb-2">
          <div>
            <p className="font-mono text-label text-accent-light uppercase">
              {active.code} · {step + 1}/{journey.steps.length}
            </p>
            <p className="mt-1 font-mono text-[0.6875rem] tracking-[0.08em] text-mist uppercase">
              {active.tag}
            </p>
          </div>

          <div key={step} className="animate-leg-in" aria-live="polite">
            <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ivory md:text-[1.5rem]">
              {active.title}
            </h3>
            <p className="mt-1.5 max-w-[56ch] text-[0.95rem] leading-relaxed text-mist">
              {active.body}
            </p>
            <p className="mt-2 font-mono text-[0.6875rem] tracking-[0.1em] text-accent-light uppercase">
              {active.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
