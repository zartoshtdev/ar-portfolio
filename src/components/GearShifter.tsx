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
  return <section ref={shellRef} className={`gear-widget gear-at-${theme} ${compact ? 'gear-widget-compact' : 'gear-widget-full'}`} aria-label={t('home.gearTitle')}>
    {!compact && <div className="gear-section-head"><span className="eyebrow"><span className="eyebrow-line" />{t('home.gearTitle')}</span></div>}
    <div className="gear-surface">
      <div className="gear-top-detail"><span /><span>AR // MODE SELECT</span><span /></div>
      <div className="gear-controls">
        <div className="gear-rail" aria-hidden="true"><div className="gear-rail-inset" /><span className="stop-point stop-top" /><span className="stop-point stop-mid" /><span className="stop-point stop-bottom" /></div>
        <button ref={knobRef} type="button" className="gear-handle" role="slider" aria-label={t('home.gearTitle')} aria-orientation="vertical" aria-valuemin={0} aria-valuemax={2} aria-valuenow={MODES.indexOf(theme)} aria-valuetext={t(`common.${theme === 'github' ? 'git' : theme}`)} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onRelease} onPointerCancel={onRelease} onKeyDown={onKeyDown}>
          <span className="gear-handle-stem" /><span className="gear-knob"><span className="knob-inner"><span className="knob-mark">AR</span></span></span>
        </button>
        {MODES.map((mode, i) => <div key={mode} className={`gear-choice choice-${mode} ${theme === mode ? 'is-selected' : ''}`} style={{'--stop-index': i} as React.CSSProperties} aria-current={theme === mode ? "true" : undefined}>
          <span className="gear-choice-icon">{mode === 'light' ? <span className="white-orb" aria-hidden="true"/> : <Icon name={mode === 'mario' ? 'mushroom' : 'github'} size={23}/>}</span>
          <span className="gear-choice-text"><strong>{t(`common.${mode === 'github' ? 'git' : mode}`)}</strong><small>{CODE[mode]}</small></span>
          {theme === mode && <span className="selected-gear-dot" />}
        </div>)}
      </div>
      <div className="gear-bottom-detail"><span>SHIFT YOUR PERSPECTIVE</span><Icon name="move" size={15} /></div>
    </div>
    
  </section>;
}
