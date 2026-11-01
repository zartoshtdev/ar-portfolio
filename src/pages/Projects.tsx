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
  return <article className={`project-card ${index === 0 ? 'project-card-featured' : ''}`} style={{'--item-index': index} as React.CSSProperties}>
    <div className="project-visual"><ProjectArt project={project}/><span className="art-corner-index">/ {project.number || String(index + 1).padStart(2,'0')}</span></div>
    <div className="project-info"><div className="project-card-meta"><span className="project-code">{theme === 'mario' ? `WORLD 1-${index + 1}` : `PROJECT / ${project.number || String(index + 1).padStart(2, '0')}`}</span>{project.sample && <Badge>{t('common.sample')}</Badge>}</div>
      <h3>{loc(project.title)}</h3><p>{loc(project.description)}</p>
      <div className="project-stack">{project.stack.map(stack => <span key={stack}>{stack}</span>)}</div>
      <div className="project-actions"><ExternalOrDisabled url={safeExternalUrl(project.github)} label={t('projects.repo')} icon="github" missing={t('projects.repoMissing')}/><ExternalOrDisabled url={safeExternalUrl(project.demo)} label={t('projects.demo')} icon="external" missing={t('projects.demoMissing')}/></div>
    </div>
  </article>;
}
export default function Projects() {
  const {t} = usePortfolio();
  const [filter, setFilter] = useState<Filter>('all');
  const filtered = projects.filter(item => filter === 'all' || item.category === filter);
  return <PageShell page="projects"><section className="content-section projects-section">
    <SectionHeader eyebrow={t('projects.featured')} heading={t('nav.projects')} count={projects.length} note={<><Icon name="sparkles" size={17}/>{t('projects.sampleTitle')}</>}/>
    <div className="filters flex flex-wrap" role="group" aria-label="Project category">{FILTERS.map(value => <button key={value} type="button" className={`filter-chip ${filter === value ? 'is-active' : ''}`} onClick={() => setFilter(value)} aria-pressed={filter === value}>{t(`projects.${value}`)}</button>)}</div>
    {filtered.length ? <div className="projects-grid grid">{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index}/>)}</div> : <div className="empty-filter"><Icon name="projects" size={33}/><p>{t('projects.empty')}</p></div>}
    <SampleNotice><span>{t('common.sampleNote')}</span><code>src/data/projects.json</code></SampleNotice>
  </section></PageShell>;
}
