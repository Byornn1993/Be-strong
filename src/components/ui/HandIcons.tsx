import { useEffect, useRef, useState } from 'react';

// Handgetekende, bewegende knopjes (Bjorns keuze 4/12 na voorbeeld): potloodje en vuilbakje in de stijl van zijn schetsjes.
// Zelfde maat als het oogje/potloodje bij Jaaroverzicht in Aurum: knop 34px, icoon 18px (raakvlak 44px via ::before).
// Elke hoofdlijn staat er twee keer in (de tweede iets verschoven en dunner): dat geeft het getekende effect.
// Animaties staan in index.css onder "Handgetekende knopjes".

function SketchPencil() {
  return (
    <svg className="hd-ic hd-pen" width="18" height="18" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className="hd-ink" d="M6 44c3.5-3.5 6 1 9.5-1.2s5 1.8 9-.6 5 1.2 8-.4" strokeWidth="3" />
      <g className="hd-pb">
        <g transform="rotate(-50 24 24)">
          <path d="M3 24l8.5-5.5v11z" />
          <path d="M3 24l8.5-5.5v11z" transform="translate(1.4 1)" strokeWidth="1.8" opacity=".45" />
          <path d="M3 24l3.2-2v4z" fill="currentColor" strokeWidth="2" />
          <path d="M11.5 18.5h23M11.5 29.5h23" />
          <path d="M11.5 18.5h23M11.5 29.5h23" transform="translate(1.4 1)" strokeWidth="1.8" opacity=".45" />
          <path d="M15 29.5l3.5-5M21 29.5l3.5-5M27 29.5l3.5-5" strokeWidth="2" />
          <path d="M34.5 18v12" />
          <path d="M38.5 18v12" strokeWidth="2.6" />
          <path d="M38.5 18.5h2.5c3 0 4.5 2.4 4.5 5.5s-1.5 5.5-4.5 5.5h-2.5" />
          <path d="M38.5 18.5h2.5c3 0 4.5 2.4 4.5 5.5s-1.5 5.5-4.5 5.5h-2.5" transform="translate(1.4 1)" strokeWidth="1.8" opacity=".45" />
        </g>
      </g>
    </svg>
  );
}

function SketchTrash() {
  const fly = 'M0-1.4c-2.6-3.6-5-1.2-2 .7M0-1.4c2.6-3.6 5-1.2 2 .7';
  return (
    <svg className="hd-ic hd-bin" width="18" height="18" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="hd-fume" strokeWidth="2.6">
        <path d="M17 6c-2-2 1.6-3.2-.4-5" />
        <path d="M31 6c-2-2 1.6-3.2-.4-5" />
      </g>
      <g className="hd-ball">
        <circle r="3.6" strokeWidth="2.6" />
      </g>
      <g className="hd-can">
        <path d="M11 20l2.8 20.8c.2 1.6 1.2 2.4 2.7 2.4h15c1.5 0 2.5-.8 2.7-2.4L37 20" />
        <path d="M11 20l2.8 20.8c.2 1.6 1.2 2.4 2.7 2.4h15c1.5 0 2.5-.8 2.7-2.4L37 20" transform="translate(1.4 1)" strokeWidth="1.8" opacity=".45" />
        <path d="M19 25l.8 12.5M29 25l-.8 12.5" strokeWidth="2.8" />
        <path d="M14.5 29l3-3M15.2 35l3-3" strokeWidth="2" />
      </g>
      <g className="hd-lid">
        <path d="M7 18.5c5.5-5.5 28.5-5.5 34 0" />
        <path d="M7 18.5c5.5-5.5 28.5-5.5 34 0" transform="translate(1.4 1)" strokeWidth="1.8" opacity=".45" />
        <path d="M7 18.5c10 1.6 24 1.6 34 0" strokeWidth="2.6" />
        <path d="M19.5 13.5V10c0-1 .6-1.6 1.6-1.6h5.8c1 0 1.6.6 1.6 1.6v3.5" strokeWidth="3.2" />
      </g>
      <g className="hd-fly hd-f1">
        <circle r="2" fill="currentColor" stroke="none" />
        <path d={fly} strokeWidth="1.5" />
      </g>
      <g className="hd-fly hd-f2">
        <circle r="1.8" fill="currentColor" stroke="none" />
        <path d={fly} strokeWidth="1.5" />
      </g>
    </svg>
  );
}

// Speelt een eenmalige animatie (klasse) af telkens `playKey` verandert.
function usePlay(playKey: number, ms: number) {
  const [playing, setPlaying] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setPlaying(false);
    const start = requestAnimationFrame(() => setPlaying(true));
    const stop = setTimeout(() => setPlaying(false), ms);
    return () => {
      cancelAnimationFrame(start);
      clearTimeout(stop);
    };
  }, [playKey, ms]);
  return playing;
}

type HandButtonProps = { label: string; on: boolean; onClick: () => void; playKey: number };

/** Potloodje: muis erover = wiebelt, aanzetten = schrijft een gouden krulletje, aan = blijft zacht schrijven. */
export function PencilButton({ label, on, onClick, playKey }: HandButtonProps) {
  const playing = usePlay(playKey, 950);
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={on} onClick={onClick} className={`hd-btn hd-pencil${on ? ' on' : ''}${playing ? ' write' : ''}`}>
      <SketchPencil />
    </button>
  );
}

/** Vuilbakje: muis erover = deksel gluurt + vliegjes, weggooien = deksel open, propje erin, wiebelen, geurlijntjes. */
export function TrashButton({ label, on, onClick, playKey }: HandButtonProps) {
  const playing = usePlay(playKey, 2100);
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={on} onClick={onClick} className={`hd-btn hd-trash${on ? ' on' : ''}${playing ? ' toss' : ''}`}>
      <SketchTrash />
    </button>
  );
}
