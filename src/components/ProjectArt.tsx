import type React from 'react';
import { safeAssetUrl } from '../lib/data';
import type { Project } from '../lib/types';
import { usePortfolio } from '../context/PortfolioContext';

export default function ProjectArt({project}: {project: Project}) {
  const {loc} = usePortfolio();
  const image = safeAssetUrl(project.image);
  if (image) return <div className="project-art art-image"><img src={image} alt={loc(project.title)} loading="lazy"/></div>;
  if (project.art === 'dashboard') return <div className="project-art art-dashboard"><div className="art-noise"/>
    <div className="dash-window"><div className="dash-window-head"><span className="dash-dot">●</span><span className="dash-dot">●</span><span className="dash-dot">●</span><span className="dash-url">nebula / analytics</span></div>
      <div className="dash-content"><div className="dash-left"><span className="dash-kicker">OVERVIEW</span><strong>84.2<span>k</span></strong><small>↗ +18.6% THIS MONTH</small><div className="dash-mini-line"><i/></div></div><div className="dash-chart">{[.34,.54,.43,.72,.6,.92,.77,1].map((bar, i) => <span key={i} style={{'--bar': bar} as React.CSSProperties}/>)}</div></div></div><span className="art-floating-badge">● LIVE INSIGHTS</span>
  </div>;
  if (project.art === 'commerce') return <div className="project-art art-commerce"><span className="commerce-orbit orb-one"/><span className="commerce-orbit orb-two"/>
    <div className="product-graphic"><span className="product-disc"/><span className="product-core"/><span className="product-reflection"/></div>
    <span className="commerce-top-word">O R B I T</span><div className="commerce-tag"><small>COLLECTION / 02</small><strong>FORM MEETS<br/>FUNCTION.</strong><span>DISCOVER <b>↗</b></span></div><div className="commerce-number">02</div>
  </div>;
  return <div className="project-art art-motion"><div className="motion-crosshair cross-a"/><div className="motion-crosshair cross-b"/><span className="motion-circle circle-one"/><span className="motion-circle circle-two"/><span className="motion-circle circle-three"/><span className="motion-main-dot"/><div className="motion-type">MOVE<br/><em>WITH</em> FEELING<span>.</span></div><span className="motion-axis">X / 120.08 &nbsp; Y / 48.12</span></div>;
}
