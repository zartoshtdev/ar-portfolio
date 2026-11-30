import { tw } from "../lib/twClasses";
import React, { useLayoutEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { Theme } from '../lib/types';
import Icon from './Icon';

const MODES: Theme[] = ['mario', 'light', 'github'];
const CODE: Record<Theme,string> = { mario: 'PIXEL / 01', light: 'DEFAULT / 02', github: 'CODE / 03' };

export default function GearShifter({ compact = false }: { compact?: boolean }) {
  const {theme, setTheme, t} = usePortfolio();
  const shellRef = useRef<HTMLElement | null>(null);
  const knobRef = useRef<HTMLButtonElement | null>(null);
  // AR_GEAR_RELEASE_FIX_V1
  const gesture = useRef<{pointerId: number; startY: number; lastY: number; moved: boolean; offsetY: number} | null>(null);

  useLayoutEffect(() => {
    if (gesture.current || !knobRef.current) return;
    knobRef.current.style.top = '';
    knobRef.current.style.transition = '';
  }, [theme]);

  const bounds = () => {
    const surface = shellRef.current;
    const controls = surface?.querySelector('.gear-controls');
    if (!surface || !controls) return null;
    const style = getComputedStyle(surface);
    const start = parseFloat(style.getPropertyValue('--gear-start')) || (compact ? 30 : 40);
    const gap = parseFloat(style.getPropertyValue('--gear-gap')) || (compact ? 73 : 94);
    return { rect: controls.getBoundingClientRect(), start, gap };
  };
  const yInRange = (clientY: number) => {
    const info = bounds();
    return info ? Math.max(info.start, Math.min(info.start + 2 * info.gap, clientY - info.rect.top)) : null;
  };
  const onDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;

    event.preventDefault();

    const handle = event.currentTarget.getBoundingClientRect();
    const offsetY = event.clientY - (handle.top + handle.height / 2);

    gesture.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      lastY: event.clientY,
      moved: false,
      offsetY
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add('is-grabbing');
  };

  const onMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const g = gesture.current;

    if (!g || g.pointerId !== event.pointerId) return;

    g.lastY = event.clientY;

    if (Math.abs(g.startY - g.lastY) > 4) {
      g.moved = true;
    }

    if (!g.moved) return;

    const y = yInRange(event.clientY - g.offsetY);

    if (y !== null && knobRef.current) {
      knobRef.current.style.transition = 'none';
      knobRef.current.style.top = `${y}px`;
    }
  };

  const onRelease = (event: React.PointerEvent<HTMLButtonElement>) => {
    const g = gesture.current;

    if (!g || g.pointerId !== event.pointerId) return;

    gesture.current = null;

    const knob = knobRef.current;

    knob?.classList.remove('is-grabbing');

    const info = bounds();

    if (event.type === 'pointercancel' || !g.moved || !info) {
      if (knob) {
        knob.style.top = '';
        knob.style.transition = '';
      }
      return;
    }

    const y = Math.max(
      info.start,
      Math.min(
        info.start + 2 * info.gap,
        event.clientY - g.offsetY - info.rect.top
      )
    );

    const nearest = Math.round((y - info.start) / info.gap);
    const nextTheme = MODES[nearest];

    if (nextTheme === theme) {
      if (knob) {
        knob.style.top = '';
        knob.style.transition = '';
      }
      return;
    }

    // Hold the new stop until React updates the theme.
    if (knob) {
      knob.style.top = `${info.start + nearest * info.gap}px`;
      knob.style.transition = '';
    }

    setTheme(nextTheme);
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const current = MODES.indexOf(theme);
    let next = current;
    if (event.key === 'ArrowUp') next = Math.max(0, current - 1);
    else if (event.key === 'ArrowDown') next = Math.min(2, current + 1);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 2;
    else return;
    event.preventDefault();
    setTheme(MODES[next]);
  };
  return <section ref={shellRef} className={tw(`gear-widget gear-at-${theme} ${compact ? 'gear-widget-compact' : 'gear-widget-full'}`)} aria-label={t('home.gearTitle')}>
    {!compact && <div className={"gear-section-head [&_p]:[color:var(--muted)] [&_p]:text-[12px] [&_p]:m-[9px_0_24px] [&_p]:leading-[1.5] max-[620px]:[&_p]:mb-[15px]"}><span className={"eyebrow inline-flex items-center gap-[10px] [font-family:var(--font-mono)] text-[10px] tracking-[.12em] font-bold [color:var(--accent)] [text-transform:uppercase] leading-[1.6] [html[data-theme=mario]_&]:[color:#c13f47] [html[data-theme=mario]_&]:font-black text-[11px] font-extrabold [html[lang=fa]_&]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&]:font-[750]! [html[lang=fa]_&]:tracking-[normal]!"}><span className={"eyebrow-line w-[20px] h-[1.5px] [flex-shrink:0] [background:currentColor]"} />{t('home.gearTitle')}</span></div>}
    <div className={"gear-surface relative [background:var(--surface)] [border:1px_solid_var(--border)] rounded-[24px] [box-shadow:var(--shadow)] overflow-hidden p-[14px_14px_10px] [backdrop-filter:blur(22px)] [-webkit-backdrop-filter:blur(22px)] [&::before]:[content:''] [&::before]:absolute [&::before]:[left:-30px] [&::before]:[top:-90px] [&::before]:w-[175px] [&::before]:h-[230px] [&::before]:rounded-full [&::before]:[background:radial-gradient(circle,rgba(144,100,252,.065),transparent_70%)] [&::before]:pointer-events-none [html[data-theme=github]_&]:[background:linear-gradient(145deg,rgba(34,28,51,.95),rgba(18,15,30,.87))] [html[data-theme=mario]_&]:[border:4px_solid_#302a45] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[box-shadow:7px_7px_0_#332943] [html[data-theme=mario]_&]:[background:#ffefbf] [html[data-theme=mario]_&]:[backdrop-filter:none] max-[620px]:max-w-[100%]"}>
      <div className={"gear-top-detail flex items-center justify-between [font-family:var(--font-mono)] text-[8px] tracking-[.11em] [color:var(--muted)] [&>span:first-child]:w-[6px] [&>span:first-child]:h-[6px] [&>span:first-child]:[background:var(--border-strong)] [&>span:first-child]:[border:1px_solid_var(--border)] [&>span:first-child]:rounded-full [&>span:last-child]:w-[6px] [&>span:last-child]:h-[6px] [&>span:last-child]:[background:var(--border-strong)] [&>span:last-child]:[border:1px_solid_var(--border)] [&>span:last-child]:rounded-full [html[data-theme=mario]_&]:[color:#4c3e55] [html[data-theme=mario]_&]:[font-family:var(--font-mono)] [html[data-theme=mario]_&]:font-black [html[lang=fa]_&]:[direction:ltr]"}><span /><span>AR // MODE SELECT</span><span /></div>
      <div className={"gear-controls relative h-[calc(var(--gear-start)_+_var(--gear-start)_+_var(--gear-gap)_+_var(--gear-gap))] mt-[4px] [html[lang=fa]_&]:[direction:ltr]"}>
        <div className={"gear-rail absolute [left:14px] [top:0] [bottom:0] w-[78px]"} aria-hidden="true"><div className={"gear-rail-inset absolute [left:35px] [top:var(--gear-start)] [bottom:var(--gear-start)] w-[15px] [transform:translateX(-50%)] [background:linear-gradient(90deg,rgba(11,11,22,.35),rgba(73,66,98,.15)_20%,rgba(237,231,255,.22)_50%,rgba(11,11,22,.31)_92%)] [border:2px_solid_var(--border-strong)] [box-shadow:inset_2px_0_7px_rgba(6,4,20,.27),0_1px_0_rgba(255,255,255,.45)] rounded-[40px] [html[data-theme=mario]_&]:[border:3px_solid_#342d46] [html[data-theme=mario]_&]:rounded-[1px] [html[data-theme=mario]_&]:[background:repeating-linear-gradient(0deg,#b08e57_0px,#b08e57_14px,#d5ac67_14px,#d5ac67_22px)] [html[data-theme=mario]_&]:[box-shadow:2px_2px_#fff8df]"} /><span className={"stop-point stop-top absolute [left:35px] z-[1] w-[29px] h-[29px] [border:1px_solid_var(--border-strong)] [background:var(--surface-muted)] rounded-full [transform:translate(-50%,-50%)] [box-shadow:inset_0_2px_3px_rgba(0,0,0,.1)] [html[data-theme=mario]_&]:[border:3px_solid_#342b48] [html[data-theme=mario]_&]:rounded-none [html[data-theme=mario]_&]:[background:#f4c65c] [html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#a47a43] [top:var(--gear-start)]"} /><span className={"stop-point stop-mid absolute [left:35px] z-[1] w-[29px] h-[29px] [border:1px_solid_var(--border-strong)] [background:var(--surface-muted)] rounded-full [transform:translate(-50%,-50%)] [box-shadow:inset_0_2px_3px_rgba(0,0,0,.1)] [html[data-theme=mario]_&]:[border:3px_solid_#342b48] [html[data-theme=mario]_&]:rounded-none [html[data-theme=mario]_&]:[background:#f4c65c] [html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#a47a43] [top:calc(var(--gear-start)_+_var(--gear-gap))]"} /><span className={"stop-point stop-bottom absolute [left:35px] z-[1] w-[29px] h-[29px] [border:1px_solid_var(--border-strong)] [background:var(--surface-muted)] rounded-full [transform:translate(-50%,-50%)] [box-shadow:inset_0_2px_3px_rgba(0,0,0,.1)] [html[data-theme=mario]_&]:[border:3px_solid_#342b48] [html[data-theme=mario]_&]:rounded-none [html[data-theme=mario]_&]:[background:#f4c65c] [html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#a47a43] [top:calc(var(--gear-start)_+_var(--gear-gap)_+_var(--gear-gap))]"} /></div>
        <button ref={knobRef} type="button" className={"gear-handle absolute z-[5] [left:49px] [top:calc(var(--gear-start)_+_var(--gear-gap))] w-[70px] h-[70px] [transform:translate(-50%,-50%)] [border:0] [background:transparent] p-0 rounded-full [touch-action:none] cursor-grab [transition:top_.46s_cubic-bezier(.18,.83,.24,1.16),filter_.22s] hover:[filter:brightness(1.05)] [&.is-grabbing]:cursor-grabbing [&.is-grabbing]:[transition:none] [&.is-grabbing]:[filter:brightness(1.09)] [will-change:top] max-[620px]:[touch-action:none] [transition:top_.38s_cubic-bezier(.22,_1,_.36,_1),_filter_.2s_ease] motion-reduce:[transition:none]! [&:not(.is-grabbing)]:[transition:top_.38s_cubic-bezier(.22,_1,_.36,_1),_filter_.2s_ease] [&.is-grabbing]:[transition:none]!"} role="slider" aria-label={t('home.gearTitle')} aria-orientation="vertical" aria-valuemin={0} aria-valuemax={2} aria-valuenow={MODES.indexOf(theme)} aria-valuetext={t(`common.${theme === 'github' ? 'git' : theme}`)} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onRelease} onPointerCancel={onRelease} onKeyDown={onKeyDown}>
          <span className={"gear-handle-stem absolute z-[1] w-[18px] h-[65px] [left:calc(50%_-_9px)] [top:calc(50%_-_23px)] rounded-[7px] [background:linear-gradient(90deg,#393449_0%,#89879d_18%,#fff_37%,#a3a1aa_66%,#302c3c_100%)] [box-shadow:2px_4px_7px_rgba(0,0,0,.23)] [transform:rotate(0deg)] [html[data-theme=mario]_&]:[background:repeating-linear-gradient(90deg,#383345_0px,#383345_5px,#f9e3ac_5px,#f9e3ac_13px,#bb8946_13px,#bb8946_19px)] [html[data-theme=mario]_&]:rounded-none"} /><span className={"gear-knob absolute z-[2] [inset:1px_0_0] w-[70px] h-[70px] rounded-full [background:radial-gradient(circle_at_35%_23%,#fff_0%,#e5e2ea_16%,#9e9aaa_39%,#322d43_77%,#0d0b18_98%)] [border:3px_solid_rgba(255,255,255,.5)] [box-shadow:inset_-7px_-8px_12px_rgba(22,12,39,.43),inset_4px_4px_5px_rgba(255,255,255,.75),0_14px_20px_rgba(29,18,55,.20),0_3px_0_rgba(27,20,42,.3)] [html[data-theme=github]_&]:[border-color:#9b83bd] [html[data-theme=github]_&]:[background:radial-gradient(circle_at_28%_18%,#e0d1f7,#917cad_27%,#342944_70%,#171020_100%)] [html[data-theme=github]_&]:[box-shadow:inset_-6px_-9px_11px_#0a0615,0_0_20px_rgba(177,119,254,.18),0_12px_18px_#090611] [html[data-theme=mario]_&]:[border:4px_solid_#342b44] [html[data-theme=mario]_&]:rounded-[5px] [html[data-theme=mario]_&]:[background:#e94d4d] [html[data-theme=mario]_&]:[box-shadow:6px_6px_0_#382e49,inset_-7px_-8px_0_#b9373c,inset_6px_6px_0_#ff9f81]"}><span className={"knob-inner flex items-center justify-center absolute [inset:10px] rounded-full [background:radial-gradient(circle_at_32%_20%,#6a617e,#211a32_75%)] [border:1px_solid_rgba(255,255,255,.5)] [box-shadow:inset_0_4px_8px_rgba(0,0,0,.5),0_1px_2px_rgba(255,255,255,.8)] [html[data-theme=github]_&]:[background:radial-gradient(circle_at_32%_20%,#6e528f,#231331_80%)] [html[data-theme=mario]_&]:[border:3px_solid_#342b44] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[inset:11px] [html[data-theme=mario]_&]:[background:#ffdc67] [html[data-theme=mario]_&]:[box-shadow:none]"}><span className={"knob-mark text-[15px] [font-family:var(--font-main)] font-black tracking-[-.11em] leading-[1] [color:#f4ecff] [text-shadow:0_0_6px_rgba(185,152,255,.6)] [html[data-theme=mario]_&]:[font-family:var(--font-mono)] [html[data-theme=mario]_&]:text-[16px] [html[data-theme=mario]_&]:[color:#2e2c45] [html[data-theme=mario]_&]:[text-shadow:none]"}>AR</span></span></span>
        </button>
        {MODES.map((mode, i) => <div key={mode} className={tw(`gear-choice choice-${mode} ${theme === mode ? 'is-selected' : ''}`)} style={{'--stop-index': i} as React.CSSProperties} aria-current={theme === mode ? "true" : undefined}>
          <span className={"gear-choice-icon min-w-[34px] w-[34px] h-[34px] rounded-[11px] [background:var(--surface-solid)] [border:1px_solid_var(--border)] flex items-center justify-center [color:var(--accent)] [html[data-theme=github]_&]:[background:rgba(11,8,22,.8)] [html[data-theme=mario]_&]:[border:2px_solid_#342b44] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[background:#fff8e2]"}>{mode === 'light' ? <span className={"white-orb block w-[17px] h-[17px] rounded-full [background:#fff] [box-shadow:0_1px_3px_rgba(0,0,0,.2),inset_0_0_0_1px_rgba(90,90,110,.13)] [border:1px_solid_rgba(66,61,100,.24)]"} aria-hidden="true"/> : <Icon name={mode === 'mario' ? 'mushroom' : 'github'} size={23}/>}</span>
          <span className={"gear-choice-text flex flex-col leading-[1.5] [white-space:nowrap] min-w-0 [&_strong]:text-[12px] [&_strong]:font-extrabold [&_small]:[font-family:var(--font-mono)] [&_small]:text-[7px] [&_small]:[color:var(--muted)] [&_small]:tracking-[.06em] [html[lang=fa]_&_strong]:text-[12px] [html[data-theme=mario]_&_strong]:[font-family:var(--font-mono)] [html[data-theme=mario]_&_strong]:font-black [html[data-theme=mario]_&_strong]:tracking-[-.04em] [html[lang=fa]_&]:[direction:rtl] [html[lang=fa]_&]:text-right max-[380px]:[&_strong]:text-[11px]"}><strong>{t(`common.${mode === 'github' ? 'git' : mode}`)}</strong><small>{CODE[mode]}</small></span>
          {theme === mode && <span className={"selected-gear-dot w-[5px] h-[5px] ml-auto [background:var(--accent)] rounded-full [flex-shrink:0] [html[data-theme=mario]_&]:[background:#e64c46] [html[data-theme=mario]_&]:rounded-none"} />}
        </div>)}
      </div>
      <div className={"gear-bottom-detail flex items-center justify-between [font-family:var(--font-mono)] text-[8px] tracking-[.11em] [color:var(--muted)] p-[10px_3px_0] [border-top:1px_solid_var(--border)] [&_svg]:[color:var(--accent)] [html[data-theme=mario]_&]:[color:#4c3e55] [html[data-theme=mario]_&]:[font-family:var(--font-mono)] [html[data-theme=mario]_&]:font-black [html[lang=fa]_&]:[direction:ltr]"}><span>SHIFT YOUR PERSPECTIVE</span><Icon name="move" size={15} /></div>
    </div>
    
  </section>;
}
