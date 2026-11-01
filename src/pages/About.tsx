import { profile, skills, certificates } from '../lib/data';
import { usePortfolio } from '../context/PortfolioContext';
import Icon, { SkillIcon } from '../components/Icon';
import Markdown from '../components/Markdown';
import { PageShell, SectionHeader } from '../components/PageShell';
import NavLink from '../components/NavLink';

export default function About() {
  const {t, loc} = usePortfolio();
  return <PageShell page="about">
    <section className="content-section about-section">
      <SectionHeader eyebrow={t('about.story')} heading={t('about.storySub')} note={<>README.md <Icon name="code" size={16}/></>}/>
      <div className="about-grid">
        <aside className="about-id-card"><div className="id-card-top"><span>IDENTITY / AR</span><Icon name="sparkles" size={16}/></div>
          <div className="id-photo"><img src="/assets/ar-logo-original.jpg" alt="AR logo" loading="lazy" width="320" height="320"/></div>
          <div className="id-description"><span className="id-available"><i/>{t('common.status')}</span><h3>{loc(profile.displayName)}</h3><p>{loc(profile.role)}</p></div>
          <div className="id-card-footer"><span>{t('about.based')}</span><strong>{loc(profile.location)}</strong></div>
        </aside>
        <article className="readme-window"><div className="readme-toolbar"><span className="readme-tab"><Icon name="file" size={17}/> &nbsp;README.md</span><span>AR / {t('about.story')}</span></div>
          <div className="markdown-body"><div className="readme-heading-mark"><span aria-hidden="true">👋</span><div><small>HELLO, WORLD.</small><strong>{loc(profile.role)}</strong></div></div>
          <p className="readme-intro">{loc(profile.aboutIntro)}</p><Markdown text={loc(profile.aboutMarkdown)}/></div>
        </article>
      </div>
    </section>
    <section className="content-section skills-section"><SectionHeader eyebrow={t('about.skills')} heading={t('about.skillsSub')} note="TECH / STACK"/>
      <div className="skills-grid">{skills.map(group => <div key={group.id} className="skills-card"><h3><Icon name="code" size={18}/>{loc(group.title)}</h3><div className="skill-list">{group.skills.map(skill => <span className="skill-pill" key={skill.name}><SkillIcon name={skill.icon} color={skill.color}/>{skill.name}</span>)}</div></div>)}</div>
    </section>
    <section className="content-section values-section"><SectionHeader eyebrow={t('about.values')} heading={t('about.valuesSub')}/>
      <div className="values-grid">{profile.focus.map((item,index) => <div key={`${item.icon}-${index}`} className="value-card"><span className="value-number">0{index+1}</span><span className="value-icon"><Icon name={item.icon || 'sparkles'} size={26}/></span><h3>{loc(item.title)}</h3><p>{loc(item.description)}</p></div>)}</div>
    </section>
    <section className="content-section about-credentials-section"><SectionHeader eyebrow={t('about.credentials')} heading={t('about.credentialsSub')} note="CREDENTIALS / 04"/>
      <div className="credentials-highlight">
        <span className="credentials-medal"><Icon name="certificates" size={37}/></span>
        <div className="credentials-summary"><span className="eyebrow small-eyebrow">{certificates.length ? `${certificates.length} ${t('nav.certificates')}` : t('common.customize')}</span>
          <h3>{certificates.length ? loc(certificates[0].title) : t('about.credentialsEmpty')}</h3>
          <p>{certificates.length ? loc(certificates[0].issuer) : t('about.credentialsDescription')}</p>
        </div>
        <NavLink to="/certificates" className="credentials-cta">{t('about.credentialsAction')} <Icon name="arrowUp" size={18}/></NavLink>
      </div>
    </section>
  </PageShell>;
}
