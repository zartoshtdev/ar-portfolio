import { tw } from "../lib/twClasses";
import { useState } from 'react';
import type React from 'react';
import { projects, safeExternalUrl } from '../lib/data';
import { usePortfolio } from '../context/PortfolioContext';
import type { Project } from '../lib/types';
import Icon from '../components/Icon';
import ProjectArt from '../components/ProjectArt';
import { Badge, ExternalOrDisabled, PageShell, SampleNotice, SectionHeader } from '../components/PageShell';

const FILTERS = ['all', 'web', 'ui', 'creative'] as const;
type Filter = typeof FILTERS[number];

function ProjectCard({project, index}: {project: Project; index: number}) {
  const {theme, t, loc} = usePortfolio();
  return <article className={tw(`project-card ${index === 0 ? 'project-card-featured' : ''}`)} style={{'--item-index': index} as React.CSSProperties}>
    <div className={"project-visual relative min-w-0 min-h-[258px] overflow-hidden max-[620px]:min-h-[247px]"}><ProjectArt project={project}/><span className={"art-corner-index absolute z-[3] [top:17px] [right:17px] [color:#fff] [font:800_10px_var(--font-mono)] tracking-[.1em] p-[7px_10px] [border:1px_solid_rgba(255,255,255,.23)] rounded-[30px] [background:rgba(0,0,0,.2)] [backdrop-filter:blur(8px)]"}>/ {project.number || String(index + 1).padStart(2,'0')}</span></div>
    <div className={"project-info p-[25px_28px_26px] flex flex-col justify-center [&_h3]:[font-family:var(--font-display)] [&_h3]:text-[clamp(22px,2.3vw,32px)] [&_h3]:leading-[1.18] [&_h3]:tracking-[-.055em] [&_h3]:font-[850] [&_h3]:m-[13px_0_9px] [&_p]:[color:var(--subtle)] [&_p]:text-[12px] [&_p]:leading-[1.9] [&_p]:max-w-[480px] [&_p]:m-[0_0_20px] [html[data-theme=mario]_&_h3]:[font-family:var(--font-mono)] [html[data-theme=mario]_&_h3]:tracking-[-.055em] [html[data-theme=mario]_&_h3]:[color:#352b48] [html[data-theme=mario]_&_p]:[color:#4e5062] [html[data-theme=mario]_&_p]:font-[650] max-[620px]:p-[23px] max-[620px]:[&_h3]:text-[26px] max-[380px]:p-[17px] [html[data-theme=github]_&]:[background:rgba(16,14,27,.38)] [&_p]:text-[14px] [&_p]:font-semibold [html[lang=fa]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_h3]:font-extrabold! [html[lang=fa]_&_h3]:tracking-[normal]! [html[lang=fa]_&_h3]:leading-[1.55] [html[lang=fa]_&_h3]:[overflow-wrap:break-word] [html[lang=fa]_&_p]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_p]:text-[15px] [html[lang=fa]_&_p]:font-bold! [html[lang=fa]_&_p]:leading-[2] [html[lang=fa]_&_p]:tracking-[normal]! [html[data-theme=mario]_&_p]:[color:#3e374c] [html[data-theme=mario]_&_p]:font-bold [html[lang=fa][data-theme=mario]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa][data-theme=mario]_&_h3]:font-black! [html[lang=fa][data-theme=mario]_&_h3]:tracking-[normal]! max-[620px]:[&_p]:text-[14px]"}><div className={"project-card-meta flex items-center justify-between gap-[10px] flex-wrap [font-family:var(--font-mono)] text-[9px] tracking-[.08em] [color:var(--muted)] [html[data-theme=github]_&]:pb-[13px] [html[data-theme=github]_&]:mb-[2px] [html[data-theme=github]_&]:[border-bottom:1px_solid_rgba(200,177,255,.14)] text-[11px] font-bold"}><span className={"project-code [color:var(--accent)] font-extrabold [html[data-theme=github]_&]:[font-family:var(--font-mono)] [html[data-theme=github]_&::before]:[content:'▣'] [html[data-theme=github]_&::before]:text-[12px] [html[data-theme=github]_&::before]:inline-block [html[data-theme=github]_&::before]:mr-[8px]"}>{theme === 'mario' ? `WORLD 1-${index + 1}` : `PROJECT / ${project.number || String(index + 1).padStart(2, '0')}`}</span>{project.sample && <Badge>{t('common.sample')}</Badge>}</div>
      <h3>{loc(project.title)}</h3><p>{loc(project.description)}</p>
      <div className={"project-stack flex gap-[7px] flex-wrap mb-[20px] [&_span]:p-[5px_9px] [&_span]:rounded-[6px] [&_span]:[background:var(--surface-muted)] [&_span]:[color:var(--subtle)] [&_span]:[border:1px_solid_var(--border)] [&_span]:[font:700_10px_var(--font-mono)] [html[data-theme=mario]_&_span]:[border:2px_solid_#342b46] [html[data-theme=mario]_&_span]:rounded-[2px] [html[data-theme=mario]_&_span]:[background:#ffdf8e] [html[data-theme=mario]_&_span]:[box-shadow:2px_2px_#342b46] [html[data-theme=github]_&_span]:[background:#262037] [html[data-theme=github]_&_span]:rounded-[15px] [html[data-theme=github]_&_span]:[border-color:rgba(168,135,235,.2)] [html[data-theme=github]_&_span]:text-[9px] [&_span]:text-[11px] [&_span]:font-[750]"}>{project.stack.map(stack => <span key={stack}>{stack}</span>)}</div>
      <div className={"project-actions [border-top:1px_solid_var(--border)] pt-[16px] flex items-center gap-[9px] flex-wrap"}><ExternalOrDisabled url={safeExternalUrl(project.github)} label={t('projects.repo')} icon="github" missing={t('projects.repoMissing')}/><ExternalOrDisabled url={safeExternalUrl(project.demo)} label={t('projects.demo')} icon="external" missing={t('projects.demoMissing')}/></div>
    </div>
  </article>;
}
export default function Projects() {
  const {t} = usePortfolio();
  const [filter, setFilter] = useState<Filter>('all');
  const filtered = projects.filter(item => filter === 'all' || item.category === filter);
  return <PageShell page="projects"><section className={"content-section projects-section mt-[58px] max-[620px]:mt-[42px]"}>
    <SectionHeader eyebrow={t('projects.featured')} heading={t('nav.projects')} count={projects.length} note={<><Icon name="sparkles" size={17}/>{t('projects.sampleTitle')}</>}/>
    <div className={"filters flex flex-wrap flex gap-[8px] flex-wrap m-[16px_0_23px]"} role="group" aria-label="Project category">{FILTERS.map(value => <button key={value} type="button" className={tw(`filter-chip ${filter === value ? 'is-active' : ''}`)} onClick={() => setFilter(value)} aria-pressed={filter === value}>{t(`projects.${value}`)}</button>)}</div>
    {filtered.length ? <div className={"projects-grid grid grid [grid-template-columns:repeat(2,minmax(0,1fr))] gap-[24px] max-[620px]:[grid-template-columns:1fr] max-[620px]:gap-[19px]"}>{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index}/>)}</div> : <div className={"empty-filter text-center p-[75px_20px] [border:1px_dashed_var(--border-strong)] rounded-[var(--radius-lg)] [color:var(--muted)] [&_svg]:[color:var(--accent)]"}><Icon name="projects" size={33}/><p>{t('projects.empty')}</p></div>}
    <SampleNotice><span>{t('common.sampleNote')}</span><code>src/data/projects.json</code></SampleNotice>
  </section></PageShell>;
}
