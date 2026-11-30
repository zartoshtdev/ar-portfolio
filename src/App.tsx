import { tw } from "./lib/twClasses";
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
  return <div className={tw(`site-frame ${visualTransition ? 'is-theme-transitioning' : ''}`)}>
    <div className={"site-ambience fixed [inset:0] overflow-hidden z-[-1] pointer-events-none [html[data-theme=mario]_&]:[background:linear-gradient(#80c5f2_5%,#a7ddf3_82%,#a0d7b2_100%)] [html[data-theme=mario]_&]:opacity-0!"} aria-hidden="true"><span className={"ambience-grid absolute [inset:0] [background-image:linear-gradient(rgba(115,96,156,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(115,96,156,.035)_1px,transparent_1px)] [background-size:74px_74px] [mask-image:radial-gradient(ellipse_at_50%_40%,black_13%,transparent_74%)] [html[data-theme=github]_&]:[background-image:linear-gradient(rgba(144,119,220,.044)_1px,transparent_1px),linear-gradient(90deg,rgba(144,119,220,.044)_1px,transparent_1px)] [html[data-theme=github]_&]:[mask-image:radial-gradient(ellipse_at_50%_35%,black_35%,transparent_86%)] [html[data-theme=mario]_&]:[background-image:none]"}/><span className={"ambient-glow glow-one absolute w-[48vw] h-[50vw] [filter:blur(4px)] opacity-[.54] rounded-full [html[data-theme=mario]_&]:hidden [right:-12%] [top:-24%] [background:radial-gradient(circle,rgba(182,171,255,.26),transparent_69%)] [html[data-theme=github]_&]:[background:radial-gradient(circle,rgba(93,47,161,.30),transparent_64%)] [html[data-theme=github]_&]:opacity-[1]"}/><span className={"ambient-glow glow-two absolute w-[48vw] h-[50vw] [filter:blur(4px)] opacity-[.54] rounded-full [html[data-theme=mario]_&]:hidden [left:-15%] [bottom:-30%] [background:radial-gradient(circle,rgba(175,214,242,.18),transparent_70%)] [html[data-theme=github]_&]:[background:radial-gradient(circle,rgba(37,49,115,.23),transparent_63%)] [html[data-theme=github]_&]:opacity-[1]"}/><span className={"ambient-cross cross-one absolute text-[28px] [color:var(--accent)] opacity-[.14] [html[data-theme=mario]_&]:[color:#fff] [html[data-theme=mario]_&]:opacity-[.65] [left:8%] [top:29%] [html[data-theme=mario]_&]:[top:20%] [html[data-theme=mario]_&]:[left:11%] [html[data-theme=mario]_&]:text-[36px] [html[data-theme=mario]_&]:[text-shadow:4px_4px_#fff]"}>✳</span><span className={"ambient-cross cross-two absolute text-[28px] [color:var(--accent)] opacity-[.14] [html[data-theme=mario]_&]:[color:#fff] [html[data-theme=mario]_&]:opacity-[.65] [right:14%] [bottom:19%] text-[13px] [html[data-theme=mario]_&]:[top:54%] [html[data-theme=mario]_&]:[right:7%] [html[data-theme=mario]_&]:text-[24px]"}>✳</span></div>
    <Header/>
    <main id="route-view" tabIndex={-1} className={tw(`route-${routePhase}`,"route-view")} key={route}>{page}</main>
    <FloatingGear/>
    <GameStrip/>
    <Footer/>
    {worldTransition && theme === 'mario' && <div className={"world-transition fixed z-[85] [left:50%] [top:29%] [transform:translateX(-50%)] min-w-[min(92vw,430px)] p-[25px_30px] text-center [border:5px_solid_#302942] [color:#fff8dd] [background:#322b46] [box-shadow:10px_10px_0_#e2b45b] flex flex-col gap-[9px] [animation:world-label_.82s_steps(6)_both] pointer-events-none [&_span]:[font:900_clamp(21px,3vw,29px)_var(--font-mono)] [&_span]:tracking-[-.07em] [&_span]:[white-space:nowrap] [&_small]:[font:900_10px_var(--font-mono)] [&_small]:tracking-[.14em] [&_small]:[color:#f3d46e] motion-reduce:[animation:none]!"} aria-hidden="true"><span>★ &nbsp; WORLD 1-{worldNum} &nbsp; ★</span><small>READY, PLAYER AR?</small></div>}
    <div className={"a11y-only absolute! w-[1px] h-[1px] [clip-path:inset(50%)] overflow-hidden [white-space:nowrap]"} role="status" aria-live="polite" aria-atomic="true">{theme === 'mario' ? 'Retro mode' : theme === 'github' ? 'GitHub mode' : 'Light mode'}</div>
  </div>;
}
export default function App() {
  return <PortfolioProvider><Site/></PortfolioProvider>;
}
