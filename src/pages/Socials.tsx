import type React from 'react';
import { safeExternalUrl, socials } from '../lib/data';
import type { Social } from '../lib/types';
import { usePortfolio } from '../context/PortfolioContext';
import Icon from '../components/Icon';
import { PageShell, SectionHeader } from '../components/PageShell';

function SocialCard({social, index}: {social: Social; index: number}) {
  const {t,loc} = usePortfolio();
  const url = safeExternalUrl(social.url);
  const cssStyle = {
    '--social-accent': /^#[0-9a-fA-F]{3,8}$/.test(social.accent ?? '') ? social.accent : '#9070e8',
    '--item-index': index,
  } as React.CSSProperties;
  const content = <><div className="social-card-top"><span className="social-brand-icon"><Icon name={social.id} size={29}/></span><span className="social-index">/ {String(index+1).padStart(2,'0')}</span></div>
    <div className="social-card-middle"><h3>{social.name}</h3><span>{social.handle}</span><p>{loc(social.description)}</p></div>
    <div className="social-card-bottom"><span>{url ? t('socials.linkReady') : t('socials.linkMissing')}</span><Icon name={url ? 'arrowUp' : 'lock'} size={18}/></div></>;
  if (url) return <a className="social-card social-enabled" style={cssStyle} href={url} target="_blank" rel="noopener noreferrer">{content}</a>;
  return <div className="social-card social-disabled" style={cssStyle} title={t('socials.linkMissing')}>{content}</div>;
}
export default function Socials() {
  const {t} = usePortfolio();
  return <PageShell page="socials"><section className="content-section social-section"><SectionHeader eyebrow={t('socials.directory')} heading={t('socials.directorySub')} note="CONNECT / AR"/>
    <div className="social-grid">{socials.map((social,index) => <SocialCard key={social.id} social={social} index={index}/>)}</div>
  </section>
  <section className="social-outro"><span className="outro-spark"><Icon name="sparkles" size={42}/></span><div><span className="eyebrow">{t('socials.invite')}</span><p>{t('socials.inviteDesc')}</p></div><span className="outro-star">✳</span></section></PageShell>;
}
