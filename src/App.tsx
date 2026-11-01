import type React from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { navItems } from './lib/data';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingGear from './components/FloatingGear';
import GameStrip from './components/GameStrip';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Socials from './pages/Socials';
import Certificates from './pages/Certificates';

function Site() {
  const {route, theme, routePhase, visualTransition, worldTransition} = usePortfolio();
  let page: React.ReactNode;
  switch (route) {
    case '/projects': page = <Projects/>; break;
    case '/about': page = <About/>; break;
    case '/socials': page = <Socials/>; break;
    case '/certificates': page = <Certificates/>; break;
    default: page = <Home/>;
  }
  const worldNum = navItems.findIndex(item => item.path === route) + 1;
  return <div className={`site-frame ${visualTransition ? 'is-theme-transitioning' : ''}`}>
    <div className="site-ambience" aria-hidden="true"><span className="ambience-grid"/><span className="ambient-glow glow-one"/><span className="ambient-glow glow-two"/><span className="ambient-cross cross-one">✳</span><span className="ambient-cross cross-two">✳</span></div>
    <Header/>
    <main id="route-view" tabIndex={-1} className={`route-${routePhase}`} key={route}>{page}</main>
    <FloatingGear/>
    <GameStrip/>
    <Footer/>
    {worldTransition && theme === 'mario' && <div className="world-transition" aria-hidden="true"><span>★ &nbsp; WORLD 1-{worldNum} &nbsp; ★</span><small>READY, PLAYER AR?</small></div>}
    <div className="a11y-only" role="status" aria-live="polite" aria-atomic="true">{theme === 'mario' ? 'Retro mode' : theme === 'github' ? 'GitHub mode' : 'Light mode'}</div>
  </div>;
}
export default function App() {
  return <PortfolioProvider><Site/></PortfolioProvider>;
}
