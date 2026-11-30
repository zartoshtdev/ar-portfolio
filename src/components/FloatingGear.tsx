import { tw } from "../lib/twClasses";
import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import Icon from './Icon';
import GearShifter from './GearShifter';

export default function FloatingGear() {
  const { route, t } = usePortfolio();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  if (route === '/') return null;
  return <div className={tw(`floating-gear ${open ? 'is-open' : ''}`)}>
    <button className={"floating-gear-trigger relative w-[51px] h-[51px] grid [place-items:center] [background:var(--text)] [border:1px_solid_var(--border)] [color:var(--bg)] rounded-[16px] [box-shadow:0_12px_35px_rgba(29,18,63,.2)] [transition:transform_.2s] hover:[transform:scale(1.05)] [html[data-theme=mario]_&]:[border:3px_solid_#332b46] [html[data-theme=mario]_&]:rounded-[3px] [html[data-theme=mario]_&]:[box-shadow:4px_4px_0_#332b46] [html[data-theme=mario]_&]:[background:#f4cf61] [html[data-theme=mario]_&]:[color:#2c273a] w-[54px] h-[54px] cursor-pointer [transition:background-color_.25s_ease,_color_.25s_ease,_border-color_.25s_ease,_transform_.25s_ease,_box-shadow_.25s_ease] active:[transform:scale(.96)] [html[data-theme=github]_&]:[box-shadow:0_8px_30px_rgba(130,_70,_220,_.22)] max-[620px]:w-[48px] max-[620px]:h-[48px] motion-reduce:[transition:none]!"} type="button" onClick={() => setOpen(v => !v)} title={t('home.gearTitle')} aria-label={t('home.gearTitle')} aria-expanded={open} aria-controls="floating-gear-panel"><Icon name="move" size={21}/><span className={"floating-trigger-dot absolute [right:8px] [top:8px] w-[5px] h-[5px] rounded-full [background:var(--accent)]"}/></button>
    <div
      id="floating-gear-panel"
      className={"floating-gear-content absolute [left:64px] [top:50%] [transform:translate(-10px,-50%)] w-[262px] opacity-0 [visibility:hidden] pointer-events-none [transition:transform_.2s_ease,opacity_.2s_ease,visibility_.2s] [html[lang=fa]_&]:[left:auto] [html[lang=fa]_&]:[right:64px] [html[lang=fa]_&]:[transform:translate(10px,-50%)] max-[790px]:[top:auto] max-[790px]:[bottom:0] max-[790px]:[transform:translate(-10px,0)] max-[790px]:[html[lang=fa]_&]:[transform:translate(10px,0)] max-[620px]:[left:0] max-[620px]:[right:auto] max-[620px]:[bottom:63px] max-[620px]:[top:auto] max-[620px]:w-[min(262px,calc(100vw_-_28px))] max-[620px]:[transform:translateY(12px)] max-[620px]:[html[lang=fa]_&]:[right:0] max-[620px]:[html[lang=fa]_&]:[left:auto] max-[620px]:[html[lang=fa]_&]:[transform:translateY(12px)] [&_.gear-widget-compact_.gear-surface]:[border-top-left-radius:0] [&_.gear-widget-compact_.gear-surface]:[border-top-right-radius:0]"}
      inert={!open}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
          setOpen(false);
          event.currentTarget.parentElement
            ?.querySelector<HTMLButtonElement>('.floating-gear-trigger')
            ?.focus();
        }
      }}
    >
      <div className={"floating-gear-panel-bar flex items-center justify-between gap-[10px] [direction:ltr] p-[6px_8px_6px_14px] [background:var(--surface-solid)] [border:1px_solid_var(--border-strong)] [border-bottom:0] rounded-[18px_18px_0_0] [html[data-theme=mario]_&]:rounded-none [html[data-theme=mario]_&]:[border:3px_solid_#342b46] [html[data-theme=mario]_&]:[border-bottom:0] [html[data-theme=mario]_&]:[background:#fff0c1]"}>
        <span className={"floating-gear-panel-label [flex:1] min-w-0 [font-family:var(--font-mono)] text-[10px] font-extrabold tracking-[.06em] [color:var(--muted)] overflow-hidden [text-overflow:ellipsis] [white-space:nowrap]"}>
          {t('home.gearTitle')}
        </span>

        <button
          type="button"
          className={"floating-gear-panel-close grid [place-items:center] [flex-shrink:0] w-[44px] h-[44px] p-0 [border:1px_solid_var(--border-strong)] rounded-[12px] [background:var(--accent-soft)] [color:var(--text)] cursor-pointer [touch-action:manipulation] [transition:background-color_.2s_ease,_color_.2s_ease,_transform_.2s_ease,_border-color_.2s_ease] active:[transform:scale(.92)] focus-visible:[outline:3px_solid_var(--accent)] focus-visible:[outline-offset:2px] [html[data-theme=github]_&]:[background:#261c3d] [html[data-theme=github]_&]:[color:#d8baff] [html[data-theme=github]_&]:[border-color:#644698] [html[data-theme=github]_&:hover]:[background:#8b5cf6] [html[data-theme=github]_&:hover]:[color:white] [html[data-theme=mario]_&]:[border:3px_solid_#342b46] [html[data-theme=mario]_&]:rounded-none [html[data-theme=mario]_&]:[background:#e84c49] [html[data-theme=mario]_&]:[color:white] [html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#342b46] [html[data-theme=mario]_&:hover]:[background:#ffcf55] [html[data-theme=mario]_&:hover]:[color:#342b46] motion-reduce:[transition:none]!"}
          title={t('nav.closeMenu')}
          aria-label={t('nav.closeMenu')}
          onClick={(event) => {
            setOpen(false);
            event.currentTarget
              .closest('.floating-gear')
              ?.querySelector<HTMLButtonElement>('.floating-gear-trigger')
              ?.focus();
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6L18 18M18 6L6 18" />
          </svg>
        </button>
      </div>

      <GearShifter compact/>
    </div>
  </div>;
}
