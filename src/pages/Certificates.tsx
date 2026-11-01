import { certificates, safeAssetUrl, safeExternalUrl } from '../lib/data';
import type { Certificate } from '../lib/types';
import { usePortfolio } from '../context/PortfolioContext';
import Icon from '../components/Icon';
import { PageShell, SectionHeader } from '../components/PageShell';

function CredentialCard({certificate, index}: {certificate: Certificate; index: number}) {
  const {loc,t} = usePortfolio();
  const image = safeAssetUrl(certificate.image);
  const file = safeAssetUrl(certificate.file);
  const verify = safeExternalUrl(certificate.verify);
  return <article className="credential-card">
    <div className="credential-image">{image ? <img src={image} alt={loc(certificate.title)} loading="lazy"/> : <Icon name="certificates" size={56}/>}<span className="credential-index">CERT / {String(index+1).padStart(2,'0')}</span></div>
    <div className="credential-content"><h3>{loc(certificate.title)}</h3>
      <div className="credential-facts"><span>{t('certificates.issuer')}<strong>{loc(certificate.issuer)}</strong></span><span>{t('certificates.date')}<strong>{certificate.date || '—'}</strong></span></div>
      {certificate.description && <p>{loc(certificate.description)}</p>}
      <div className="credential-actions">{file ? <><a href={file} target="_blank" rel="noopener noreferrer"><Icon name="file" size={16}/>{t('common.preview')}</a><a href={file} download><Icon name="download" size={16}/>{t('common.download')}</a></> : <span className="muted-action"><Icon name="lock" size={15}/>{t('certificates.fileMissing')}</span>}{verify && <a href={verify} target="_blank" rel="noopener noreferrer"><Icon name="external" size={16}/>{t('common.verify')}</a>}</div>
    </div>
  </article>;
}
export default function Certificates() {
  const {t} = usePortfolio();
  return <PageShell page="certificates"><section className="content-section certificate-section"><SectionHeader eyebrow={t('certificates.archive')} heading={t('nav.certificates')} count={certificates.length} note="MILESTONES / AR"/>
    {certificates.length ? <div className="certificates-grid">{certificates.map((certificate,index) => <CredentialCard key={certificate.id} certificate={certificate} index={index}/>)}</div> : <div className="certificate-empty">
      <div className="certificate-empty-art" aria-hidden="true"><div className="certificate-outline"><span className="certificate-glyph"><Icon name="certificates" size={62}/></span><span className="cert-line cert-line-a"/><span className="cert-line cert-line-b"/><span className="cert-line cert-line-c"/><span className="cert-seal">AR ✳</span></div><span className="certificate-orbit o1"/><span className="certificate-orbit o2"/></div>
      <div className="certificate-empty-copy"><span className="eyebrow">{t('common.customize')}</span><h3>{t('certificates.emptyTitle')}</h3><p>{t('certificates.emptyDesc')}</p><div className="file-path-pill"><Icon name="file" size={16}/>src/data/certificates.json<Icon name="arrowUp" size={14}/></div><small>{t('certificates.sample')}</small></div>
    </div>}
  </section></PageShell>;
}
