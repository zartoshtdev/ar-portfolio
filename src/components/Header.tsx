import { tw } from "../lib/twClasses";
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
  return <header className={tw(`site-header ${home ? 'header-home' : ''}`)}>
    <div className={"header-inner flex items-center justify-between h-[86px] flex items-center justify-between gap-[20px] max-w-[1504px] p-[0_clamp(20px,4.7vw,76px)] m-auto [border-bottom:1px_solid_var(--border)] [html[data-theme=mario]_&]:[border-bottom:4px_solid_#342b4b] max-[790px]:h-[73px] max-[790px]:[padding-inline:21px] max-[620px]:h-[70px] max-[620px]:[padding-inline:17px] max-[380px]:[padding-inline:11px]"} dir="ltr">
      <NavLink className={"brand flex items-center gap-[14px] [flex-shrink:0] max-[620px]:gap-[9px]"} to="/" aria-label={`AR — ${t('nav.home')}`}>
        <span className={"brand-mark [font-family:var(--font-display)] text-[29px] font-black tracking-[-.13em] leading-[1] [html[data-theme=mario]_&]:[text-shadow:3px_3px_0_#fff] max-[620px]:text-[26px]"}>AR<span className={"brand-dot [color:var(--accent)] text-[36px] [html[data-theme=mario]_&]:[color:#ec4443] max-[620px]:text-[31px]"}>.</span></span>
        <span className={"brand-copy [border-left:1px_solid_var(--border-strong)] pl-[13px] flex flex-col leading-[1.5] tracking-[.1em] [&_strong]:text-[10px] [&_strong]:font-extrabold [&_small]:[font-family:var(--font-mono)] [&_small]:text-[8px] [&_small]:[color:var(--muted)] [&_small]:tracking-[.18em] [html[lang=fa]_&]:[border-left:0] [html[lang=fa]_&]:pl-0 [html[lang=fa]_&]:[border-right:1px_solid_var(--border-strong)] [html[lang=fa]_&]:pr-[13px] [html[data-theme=mario]_&_small]:[font-family:var(--font-mono)] max-[620px]:pl-[10px] max-[620px]:[&_strong]:text-[9px] max-[620px]:[&_small]:text-[7px] max-[380px]:[&_strong]:text-[8px] max-[380px]:[&_small]:text-[6px] [&_strong]:text-[11px] [&_strong]:font-[850] [&_small]:text-[10px] [&_small]:font-bold"}><strong>AR / PORTFOLIO</strong><small>{t('common.edition')}</small></span>
      </NavLink>
      <nav className={tw(`desktop-navigation ${home ? 'desktop-navigation-home' : ''}`)} aria-label="Main navigation">
        {home ? <span className={"header-home-note flex items-center gap-[12px] [font-family:var(--font-mono)] text-[10px] tracking-[.16em] font-medium [html[data-theme=mario]_&]:[font-family:var(--font-mono)]"}><span className={"live-dot w-[7px] h-[7px] rounded-full [background:#82cda4] [box-shadow:0_0_0_5px_rgba(100,187,142,.12)]"} />{t('home.interactive')}</span> : <>
          <NavLink to="/" className={"header-home-link flex items-center gap-[7px] [color:var(--text)]!"}><Icon name="home" size={16} />{t('nav.home')}</NavLink>
          {navItems.map(item => <NavLink key={item.key} to={item.path} className={tw(route === item.path ? 'is-current' : '')} aria-current={route === item.path ? 'page' : undefined}>{t(`nav.${item.path.slice(1)}`)}</NavLink>)}
        </>}
      </nav>
      <div className={"header-actions flex items-center flex items-center gap-[14px] [flex-shrink:0] max-[620px]:gap-[8px]"}>
        <div className={"language-switch ar-language-switch [border:1px_solid_var(--border)] [background:var(--surface)] p-[4px] flex gap-[2px] items-center rounded-[30px] [box-shadow:0_4px_15px_rgba(0,0,0,.02)] [&_button]:[border:0] [&_button]:min-w-[41px] [&_button]:h-[30px] [&_button]:[color:var(--muted)] [&_button]:rounded-[19px] [&_button]:[background:transparent] [&_button]:text-[11px] [&_button]:[font-family:var(--font-main)] [&_button]:font-extrabold [&_button.selected]:[background:var(--text)] [&_button.selected]:[color:var(--bg)] [&_button.selected]:[box-shadow:0_2px_8px_rgba(0,0,0,.1)] [&>span]:w-[1px] [&>span]:h-[12px] [&>span]:[background:var(--border)] [html[data-theme=mario]_&]:[border:3px_solid_#352b47] [html[data-theme=mario]_&]:rounded-[3px] [html[data-theme=mario]_&]:[background:#fff6d8] [html[data-theme=mario]_&]:p-[3px] [html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#342c4b] [html[data-theme=mario]_&_button]:rounded-[1px] [html[data-theme=mario]_&_button.selected]:[background:#e84c49] [html[data-theme=mario]_&_button.selected]:[color:#fff] max-[620px]:[&_button]:min-w-[34px] max-[620px]:[&_button]:h-[30px] max-[620px]:[&_button]:text-[10px] max-[380px]:[&_button]:min-w-[30px] [html[lang=fa]_&_button[lang=fa]]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif] [html[lang=fa]_&_button[lang=fa]]:text-[15px] [html[lang=fa]_&_button[lang=fa]]:font-extrabold [&_button[lang=fa]]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif] [&_button[lang=fa]]:text-[15px] [&_button[lang=fa]]:font-extrabold"} dir="ltr" role="group" aria-label={t('common.switchLang')}>

  <button
    type="button"
    lang="en"
    dir="ltr"
    title="English"
    aria-label="English"
    aria-pressed={lang === 'en'}
    className={tw(lang === 'en' ? 'selected' : '')}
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
    className={tw(lang === 'fa' ? 'selected' : '')}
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
        <button type="button" className={"mobile-menu-btn hidden items-center justify-center w-[42px] h-[42px] rounded-[12px] [border:1px_solid_var(--border)] [background:var(--surface)] [color:var(--text)] max-[790px]:flex"} onClick={() => setMenuOpen(v => !v)} aria-label={t(menuOpen ? 'nav.closeMenu' : 'nav.openMenu')} aria-expanded={menuOpen} aria-controls="mobile-nav"><Icon name={menuOpen ? 'close' : 'menu'} size={22} /></button>
      </div>
    </div>
    <nav id="mobile-nav" className={tw(`mobile-nav ${menuOpen ? 'is-open' : ''}`)} aria-label="Mobile navigation" inert={!menuOpen}>
      <NavLink to="/" onNavigate={() => setMenuOpen(false)}><Icon name="home" size={19} />{t('nav.home')}</NavLink>
      {navItems.map(item => <NavLink key={item.path} to={item.path} onNavigate={() => setMenuOpen(false)}><Icon name={item.icon} size={19} />{t(`nav.${item.path.slice(1)}`)}</NavLink>)}
    </nav>
  </header>;
}
