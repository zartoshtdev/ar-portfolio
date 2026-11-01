import { useState } from 'react';
import type React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { navItems, profile } from '../lib/data';
import Icon from '../components/Icon';
import GearShifter from '../components/GearShifter';
import HeroLogo from '../components/HeroLogo';
import NavLink from '../components/NavLink';

export default function Home() {
  const {theme, t} = usePortfolio();
  const [reacting, setReacting] = useState(false);
  const themeStatus = t(`home.theme${theme === 'github' ? 'Github' : theme === 'mario' ? 'Mario' : 'Light'}`);
  return <div className="home-page relative w-full">
    <div className="home-grid">
      <aside className="home-shifter zone-shifter"><div className="zone-indicator">01 / <span>INTERACT</span></div><GearShifter /></aside>
      <section className="home-center zone-center" aria-label="AR personal mark">
        <div className="hero-top-index"><span className="hero-top-pip"/>{t('home.centralLabel')}<span className="hero-top-pip"/></div>
        <HeroLogo reacting={reacting}/>
        <div className="hero-statement" dir="ltr"><div className="statement-pre">WELCOME TO THE</div><h1><span>NEW ERA</span><br/><em>OF FRONTEND DEVELOPMENT.</em></h1></div>
        <p className="sr-only">{profile.motto}</p>
        <div className="hero-caption"><span className="caption-cross">✳</span><span>{t('home.intro')}</span></div>
        <div className="hero-theme-status"><span className="status-led"/>{themeStatus}</div>
      </section>
      <aside className="home-menu zone-menu"><div className="zone-indicator menu-zone-indicator">02 / <span>DISCOVER</span></div>
        <div className="section-menu-head"><span className="eyebrow"><span className="eyebrow-line"/>{t('home.destinations')}</span><p>{t('home.destinationsSub')}</p></div>
        <nav className="destination-list grid" aria-label={t('home.discover')}>
          {navItems.map((item, index) => <NavLink key={item.path} to={item.path} className={`destination-card card-${item.path.slice(1)}`} style={{'--item-index': index} as React.CSSProperties} onMouseEnter={() => setReacting(true)} onMouseLeave={() => setReacting(false)} onFocus={() => setReacting(true)} onBlur={() => setReacting(false)}>
            <span className="destination-icon"><Icon name={item.icon} size={26}/></span>
            <span className="destination-text"><span className="destination-name">{t(`nav.${item.path.slice(1)}`)}</span><span className="destination-desc">{t(item.descriptionKey)}</span></span>
            <span className="destination-action"><Icon name="arrowUp" size={19}/></span><span className="destination-num">{item.number}</span>
          </NavLink>)}
        </nav>
        <div className="destination-footnote"><span className="cursor-brackets">[ + ]</span>{t('home.discover')}</div>
      </aside>
    </div>
    <div className="home-bottom-mark"><span>◉ &nbsp; {t('home.kicker')}</span><span>AR / © {new Date().getFullYear()} &nbsp;—&nbsp; 03 MODES</span></div>
  </div>;
}
