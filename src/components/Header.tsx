import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { navItems } from '../lib/data';
import Icon from './Icon';
import NavLink from './NavLink';

export default function Header() {
  const { route, lang, setLang, t } = usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [route, lang]);
  const home = route === '/';
  return <header className={`site-header ${home ? 'header-home' : ''}`}>
    <div className="header-inner flex items-center justify-between" dir="ltr">
      <NavLink className="brand" to="/" aria-label={`AR — ${t('nav.home')}`}>
        <span className="brand-mark">AR<span className="brand-dot">.</span></span>
        <span className="brand-copy"><strong>AR / PORTFOLIO</strong><small>{t('common.edition')}</small></span>
      </NavLink>
      <nav className={`desktop-navigation ${home ? 'desktop-navigation-home' : ''}`} aria-label="Main navigation">
        {home ? <span className="header-home-note"><span className="live-dot" />{t('home.interactive')}</span> : <>
          <NavLink to="/" className="header-home-link"><Icon name="home" size={16} />{t('nav.home')}</NavLink>
          {navItems.map(item => <NavLink key={item.key} to={item.path} className={route === item.path ? 'is-current' : ''} aria-current={route === item.path ? 'page' : undefined}>{t(`nav.${item.path.slice(1)}`)}</NavLink>)}
        </>}
      </nav>
      <div className="header-actions flex items-center">
        <div className="language-switch ar-language-switch" dir="ltr" role="group" aria-label={t('common.switchLang')}>

  <button
    type="button"
    lang="en"
    dir="ltr"
    title="English"
    aria-label="English"
    aria-pressed={lang === 'en'}
    className={lang === 'en' ? 'selected' : ''}
    onPointerDown={(event) => {
      if (event.button === 0) {
        event.stopPropagation();
        setLang('en');
      }
    }}
    onClick={(event) => {
      event.stopPropagation();
      setLang('en');
    }}
  >
    EN
  </button>

  <span aria-hidden="true" />

  <button
    type="button"
    lang="fa"
    dir="rtl"
    title="فارسی"
    aria-label="فارسی"
    aria-pressed={lang === 'fa'}
    className={lang === 'fa' ? 'selected' : ''}
    onPointerDown={(event) => {
      if (event.button === 0) {
        event.stopPropagation();
        setLang('fa');
      }
    }}
    onClick={(event) => {
      event.stopPropagation();
      setLang('fa');
    }}
  >
    فارسی
  </button>

</div>
        <button type="button" className="mobile-menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label={t(menuOpen ? 'nav.closeMenu' : 'nav.openMenu')} aria-expanded={menuOpen} aria-controls="mobile-nav"><Icon name={menuOpen ? 'close' : 'menu'} size={22} /></button>
      </div>
    </div>
    <nav id="mobile-nav" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation" inert={!menuOpen}>
      <NavLink to="/" onNavigate={() => setMenuOpen(false)}><Icon name="home" size={19} />{t('nav.home')}</NavLink>
      {navItems.map(item => <NavLink key={item.path} to={item.path} onNavigate={() => setMenuOpen(false)}><Icon name={item.icon} size={19} />{t(`nav.${item.path.slice(1)}`)}</NavLink>)}
    </nav>
  </header>;
}
