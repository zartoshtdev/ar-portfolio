import type React from 'react';
import type { Route } from '../lib/types';
import { usePortfolio } from '../context/PortfolioContext';
import Icon from './Icon';
import NavLink from './NavLink';

type PageKey = 'projects' | 'about' | 'socials' | 'certificates';
const NUMBERS: Record<PageKey,string> = { projects: '01', about: '02', socials: '03', certificates: '04' };
export function PageIntro({page}: {page: PageKey}) {
  const {t} = usePortfolio();
  return <div className="page-intro">
    <div className="page-intro-copy relative"><span className="eyebrow page-eyebrow"><span className="eyebrow-line"/>{t(`${page}.eyebrow`)}</span>
      <h1 className="page-heading"><span>{t(`${page}.titleA`)}</span><br/><em>{t(`${page}.titleB`)}</em></h1>
      <p className="page-lead">{t(`${page}.lead`)}</p><div className="page-head-marker"><span className="marker-plus">＋</span> AR / {t('common.edition')}</div>
    </div>
    <div className="page-intro-art" aria-hidden="true"><div className="intro-art-rings"><span className="intro-ring intro-ring-1"/><span className="intro-ring intro-ring-2"/><span className="intro-ring intro-ring-3"/><div className="intro-art-center"><Icon name={page} size={74}/></div><span className="intro-art-number">{NUMBERS[page]}</span><span className="intro-satellite satellite-a"/><span className="intro-satellite satellite-b"/></div></div>
  </div>;
}
export function PageShell({page, children}: {page: PageKey; children: React.ReactNode}) {
  const {t} = usePortfolio();
  return <div className={`interior-page ${page}-page`}><div className="interior-inner"><NavLink to="/" className="return-link"><Icon name="back" size={15}/><span>{t('nav.back')}</span></NavLink><PageIntro page={page}/>{children}</div></div>;
}
export function SectionHeader({eyebrow, heading, note, count}: {eyebrow: string; heading: string; note?: React.ReactNode; count?: number}) {
  return <div className="section-topline"><div><span className="eyebrow small-eyebrow">{eyebrow}</span><h2>{heading}{count !== undefined && <span className="item-count"> / {String(count).padStart(2, '0')}</span>}</h2></div>{note && <span className="section-note">{note}</span>}</div>;
}
export function SampleNotice({children}: {children: React.ReactNode}) {
  return <div className="edit-data-note"><Icon name="code" size={18}/>{children}</div>;
}
export function ExternalOrDisabled({url, label, icon, missing}: {url: string | null; label: string; icon: string; missing: string}) {
  if (!url) return <span className="project-button is-disabled" title={missing} aria-label={missing}><Icon name={icon} size={16}/>{label}<span className="coming-dot">· · ·</span></span>;
  return <a className="project-button" href={url} target="_blank" rel="noopener noreferrer"><Icon name={icon} size={16}/>{label}<Icon name="arrowUp" size={14}/></a>;
}
export function Badge({children}: {children: React.ReactNode}) {return <span className="sample-tag">{children}</span>;}
export const navRouteOfPage = (page: PageKey): Route => `/${page}`;
