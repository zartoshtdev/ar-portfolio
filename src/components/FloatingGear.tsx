import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import Icon from './Icon';
import GearShifter from './GearShifter';

export default function FloatingGear() {
  const { route, t } = usePortfolio();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  if (route === '/') return null;
  return <div className={`floating-gear ${open ? 'is-open' : ''}`}>
    <button className="floating-gear-trigger" type="button" onClick={() => setOpen(v => !v)} title={t('home.gearTitle')} aria-label={t('home.gearTitle')} aria-expanded={open} aria-controls="floating-gear-panel"><Icon name="move" size={21}/><span className="floating-trigger-dot"/></button>
    <div
      id="floating-gear-panel"
      className="floating-gear-content"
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
      <div className="floating-gear-panel-bar">
        <span className="floating-gear-panel-label">
          {t('home.gearTitle')}
        </span>

        <button
          type="button"
          className="floating-gear-panel-close"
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
