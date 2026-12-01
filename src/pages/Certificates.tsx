import ProjectLightbox from '../components/ProjectLightbox';
import { certificates, safeAssetUrl, safeExternalUrl } from '../lib/data';
import type { Certificate } from '../lib/types';
import { usePortfolio } from '../context/PortfolioContext';
import Icon from '../components/Icon';
import { PageShell, SectionHeader } from '../components/PageShell';


// AR_CERTIFICATE_V14_V2

const frontendCourseTechnologies = [
  {
    name: 'HTML5',
    icon: 'html5',
    color: 'E34F26',
    short: 'HTML',
    fa: 'ساختار صفحات وب',
    en: 'Semantic web structure'
  },
  {
    name: 'CSS3',
    icon: 'css',
    color: '663399',
    short: 'CSS',
    fa: 'طراحی و واکنش‌گرایی',
    en: 'Styling and responsive design'
  },
  {
    name: 'JavaScript',
    icon: 'javascript',
    color: 'D4AD00',
    short: 'JS',
    fa: 'منطق و تعاملات رابط کاربری',
    en: 'Programming and interactions'
  },
  {
    name: 'TypeScript',
    icon: 'typescript',
    color: '3178C6',
    short: 'TS',
    fa: 'برنامه‌نویسی تایپ‌محور',
    en: 'Type-safe development'
  },
  {
    name: 'React',
    icon: 'react',
    color: '149ECA',
    short: 'R',
    fa: 'توسعه رابط‌های کامپوننت‌محور',
    en: 'Component-based interfaces'
  }
];

function CertificateTechnologies() {
  const {lang} = usePortfolio();
  const fa = lang === 'fa';

  return (
    <section className="ar-credential-details">

      <span className="ar-credential-eyebrow">
        FRONTEND DEVELOPMENT / COURSE
      </span>

      <h4>
        {fa
          ? 'مهارت‌ها و فناوری‌های دوره'
          : 'Course skills and technologies'}
      </h4>

      <div className="ar-credential-tech-grid">
        {frontendCourseTechnologies.map(tech => (
          <div
            className="ar-credential-tech"
            key={tech.name}
          >
            <span className="ar-credential-tech-icon">
              <span
                className="ar-credential-tech-fallback"
                aria-hidden="true"
              >
                {tech.short}
              </span>

              <img
                src={'https://cdn.simpleicons.org/' +
                  tech.icon + '/' + tech.color}
                alt=""
                loading="lazy"
                decoding="async"
                onError={event => {
                  event.currentTarget.style.display = 'none';
                }}
              />
            </span>

            <div className="ar-credential-tech-text">
              <strong dir="ltr">
                {tech.name}
              </strong>

              <small>
                {fa ? tech.fa : tech.en}
              </small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CredentialCard({certificate, index}: {certificate: Certificate; index: number}) {
  const {loc,t} = usePortfolio();
  const image = safeAssetUrl(certificate.image);
  const file = safeAssetUrl(certificate.file);
  const verify = safeExternalUrl(certificate.verify);
  return <article className={"credential-card [border:1px_solid_var(--border)] [background:var(--surface)] rounded-[var(--radius-lg)] overflow-hidden [html[data-theme=mario]_&]:[background:#fff5d5] [html[data-theme=mario]_&]:[border:4px_solid_#342c48] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[box-shadow:6px_6px_0_#342c48] [html[data-theme=github]_&]:rounded-[12px] [html[data-theme=github]_&]:[border-color:rgba(194,170,232,.20)]"}>
    <div className={"credential-image relative h-[220px] [background:linear-gradient(135deg,var(--accent-soft),var(--surface-muted))] grid [place-items:center] [color:var(--accent)] [&_img]:w-full [&_img]:h-full [&_img]:[object-fit:contain] [&_img]:p-[8px]"}>{image ? <a
  href={image}
  data-ar-certificate-preview
  aria-haspopup="dialog"
  aria-label={t('common.preview')}
  className="ar-certificate-cover"
>
  <img
    src={image}
    alt={loc(certificate.title)}
    loading="lazy"
  />
</a> : <Icon name="certificates" size={56}/>}<span className={"credential-index absolute [top:14px] [right:14px] [background:var(--surface-solid)] [border:1px_solid_var(--border)] p-[5px_8px] [font:800_10px_var(--font-mono)] [color:var(--accent)]"}>CERT / {String(index+1).padStart(2,'0')}</span></div>
    <div className={"credential-content p-[23px_24px_26px] [&_h3]:text-[22px] [&_h3]:tracking-[-.035em] [&_h3]:m-[0_0_17px] [&_p]:[color:var(--subtle)] [&_p]:text-[12px] [&_p]:leading-[1.8] [html[data-theme=mario]_&_h3]:[font-family:var(--font-mono)] [html[data-theme=mario]_&_h3]:tracking-[-.055em] [html[data-theme=mario]_&_h3]:[color:#352b48] [&_p]:text-[14px] [&_p]:font-semibold [&_p]:leading-[1.9] [&_h3]:font-[850] [html[lang=fa]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_h3]:font-extrabold! [html[lang=fa]_&_h3]:tracking-[normal]! [html[lang=fa]_&_h3]:leading-[1.55] [html[lang=fa]_&_h3]:[overflow-wrap:break-word] [html[lang=fa]_&_p]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_p]:text-[15px] [html[lang=fa]_&_p]:font-bold! [html[lang=fa]_&_p]:leading-[2] [html[lang=fa]_&_p]:tracking-[normal]! [html[lang=fa][data-theme=mario]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa][data-theme=mario]_&_h3]:font-black! [html[lang=fa][data-theme=mario]_&_h3]:tracking-[normal]!"}><h3>{loc(certificate.title)}</h3>
      <div className={"credential-facts flex gap-[24px] flex-wrap [&_span]:[font:700_9px_var(--font-mono)] [&_span]:[color:var(--muted)] [&_span]:flex [&_span]:flex-col [&_span]:gap-[6px] [&_strong]:[font:700_12px_var(--font-main)] [&_strong]:[color:var(--text)] [&_strong]:text-[13px] [&_strong]:font-[750]"}><span>{t('certificates.issuer')}<strong>{loc(certificate.issuer)}</strong></span><span>{t('certificates.date')}<strong>{certificate.date || '—'}</strong></span></div>
      {certificate.description && <p>{loc(certificate.description)}</p>}
      {certificate.id === 'rashed-frontend-developer' && (
        <CertificateTechnologies/>
      )}

      <div className={"credential-actions flex gap-[10px] flex-wrap [border-top:1px_solid_var(--border)] pt-[15px] mt-[19px] [&_a]:text-[11px] [&_a]:font-[750] [&_a]:inline-flex [&_a]:items-center [&_a]:gap-[7px] [&_a]:[color:var(--accent)] [&_.muted-action]:text-[11px] [&_.muted-action]:font-[750] [&_.muted-action]:inline-flex [&_.muted-action]:items-center [&_.muted-action]:gap-[7px] [&_.muted-action]:[color:var(--accent)] [&_.muted-action]:[color:var(--muted)] [&_a:hover]:[text-decoration:underline] [&_a]:text-[12px] [&_a]:font-extrabold"}>{file ? <><a href={image || file} data-ar-certificate-preview={image ? true : undefined} aria-haspopup={image ? "dialog" : undefined} target="_blank" rel="noopener noreferrer"><Icon name="file" size={16}/>{t('common.preview')}</a><a href={file} download><Icon name="download" size={16}/>{t('common.download')}</a></> : <span className="muted-action"><Icon name="lock" size={15}/>{t('certificates.fileMissing')}</span>}{verify && <a href={verify} target="_blank" rel="noopener noreferrer"><Icon name="external" size={16}/>{t('common.verify')}</a>}</div>
    </div>
  </article>;
}
export default function Certificates() {
  const {t} = usePortfolio();
  return <PageShell page="certificates"><ProjectLightbox/><section className={"content-section certificate-section mt-[58px] max-[620px]:mt-[42px]"}><SectionHeader eyebrow={t('certificates.archive')} heading={t('nav.certificates')} count={certificates.length} note="MILESTONES / AR"/>
    {certificates.length ? <div className={"certificates-grid grid [grid-template-columns:repeat(2,minmax(0,1fr))] gap-[20px] max-[620px]:[grid-template-columns:1fr]"}>{certificates.map((certificate,index) => <CredentialCard key={certificate.id} certificate={certificate} index={index}/>)}</div> : <div className={"certificate-empty grid [grid-template-columns:minmax(230px,.8fr)_minmax(0,1.2fr)] items-center gap-[40px] min-h-[350px] p-[35px_43px] [background:var(--surface)] [border:1px_dashed_var(--border-strong)] rounded-[var(--radius-lg)] overflow-hidden [html[data-theme=mario]_&]:[background:#fff3cf] [html[data-theme=mario]_&]:[border:4px_dashed_#342b46] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[box-shadow:7px_7px_0_#342b46] max-[620px]:flex max-[620px]:flex-col max-[620px]:gap-[12px] max-[620px]:p-[22px] max-[620px]:min-h-0 max-[620px]:items-stretch"}>
      <div className={"certificate-empty-art relative h-[295px] grid [place-items:center] max-[620px]:h-[205px]"} aria-hidden="true"><div className={"certificate-outline w-[220px] h-[240px] relative z-[2] [border:10px_solid_var(--surface-solid)] [outline:1px_solid_var(--border-strong)] rounded-[9px] [background:var(--surface-muted)] [transform:rotate(-7deg)] flex flex-col items-center pt-[27px] [box-shadow:0_16px_45px_rgba(38,26,61,.13)] [&::before]:[content:''] [&::before]:absolute [&::before]:[inset:10px] [&::before]:[border:1px_solid_var(--border-strong)] [&::before]:rounded-[1px] [&::before]:pointer-events-none [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[border:7px_solid_#342b46] [html[data-theme=mario]_&]:[box-shadow:7px_7px_0_#342b46] [html[data-theme=mario]_&]:[background:#ffdd91] max-[620px]:w-[154px] max-[620px]:h-[178px] max-[620px]:pt-[19px] max-[620px]:[border-width:6px]"}><span className={"certificate-glyph [color:var(--accent)] opacity-[.58] max-[620px]:[&_svg]:h-[45px] max-[620px]:[&_svg]:w-[45px]"}><Icon name="certificates" size={62}/></span><span className={"cert-line cert-line-a w-[57%] h-[6px] mt-[10px] rounded-[10px] [background:var(--border-strong)] max-[620px]:h-[4px] max-[620px]:mt-[6px]"}/><span className={"cert-line cert-line-b w-[57%] h-[6px] mt-[10px] rounded-[10px] [background:var(--border-strong)] max-[620px]:h-[4px] max-[620px]:mt-[6px] w-[65%] opacity-[.45]"}/><span className={"cert-line cert-line-c w-[57%] h-[6px] mt-[10px] rounded-[10px] [background:var(--border-strong)] max-[620px]:h-[4px] max-[620px]:mt-[6px] w-[42%] opacity-[.35]"}/><span className={"cert-seal absolute [right:20px] [bottom:15px] [background:var(--accent)] [color:var(--accent-contrast)] w-[58px] h-[58px] grid [place-items:center] rounded-full [font:900_11px_var(--font-mono)] [transform:rotate(-8deg)] [box-shadow:0_7px_15px_rgba(54,24,106,.2)] [html[data-theme=mario]_&]:[background:#e74d4d] [html[data-theme=mario]_&]:[color:#fff] [html[data-theme=mario]_&]:[border:3px_solid_#342b46] [html[data-theme=mario]_&]:rounded-[1px] max-[620px]:w-[44px] max-[620px]:h-[44px] max-[620px]:text-[9px] max-[620px]:[right:9px] max-[620px]:[bottom:6px]"}>AR ✳</span></div><span className={"certificate-orbit o1 absolute [border:1px_solid_var(--border-strong)] rounded-full h-[280px] w-[280px] [&.o2]:h-[215px] [&.o2]:w-[215px] [&.o2]:[border-style:dashed] [&.o2]:[transform:rotate(22deg)] max-[620px]:w-[220px] max-[620px]:h-[220px] max-[620px]:[&.o2]:h-[170px] max-[620px]:[&.o2]:w-[170px]"}/><span className={"certificate-orbit o2 absolute [border:1px_solid_var(--border-strong)] rounded-full h-[280px] w-[280px] [&.o2]:h-[215px] [&.o2]:w-[215px] [&.o2]:[border-style:dashed] [&.o2]:[transform:rotate(22deg)] max-[620px]:w-[220px] max-[620px]:h-[220px] max-[620px]:[&.o2]:h-[170px] max-[620px]:[&.o2]:w-[170px]"}/></div>
      <div className={"certificate-empty-copy flex flex-col [align-items:flex-start] gap-[13px] [&_h3]:text-[clamp(26px,3.3vw,42px)] [&_h3]:[font-family:var(--font-display)] [&_h3]:font-[850] [&_h3]:tracking-[-.07em] [&_h3]:leading-[1.2] [&_h3]:m-0 [&_p]:[color:var(--subtle)] [&_p]:text-[13px] [&_p]:leading-[1.95] [&_p]:m-0 [&_p]:max-w-[470px] [&_small]:text-[11px] [&_small]:[color:var(--muted)] [&_small]:leading-[1.65] [html[data-theme=mario]_&_h3]:[font-family:var(--font-mono)] [html[data-theme=mario]_&_h3]:text-[clamp(24px,3vw,36px)] [html[data-theme=mario]_&_h3]:[color:#312a44] [html[data-theme=mario]_&_h3]:tracking-[-.06em] [html[data-theme=mario]_&_p]:[color:#464556] [html[lang=fa]_&]:[align-items:flex-start] max-[620px]:[&_h3]:text-[27px] [&_p]:text-[14px] [&_p]:font-semibold [&_p]:leading-[1.9] [html[lang=fa]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_h3]:font-extrabold! [html[lang=fa]_&_h3]:tracking-[normal]! [html[lang=fa]_&_h3]:leading-[1.55] [html[lang=fa]_&_h3]:[overflow-wrap:break-word] [html[lang=fa]_&_p]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_p]:text-[15px] [html[lang=fa]_&_p]:font-bold! [html[lang=fa]_&_p]:leading-[2] [html[lang=fa]_&_p]:tracking-[normal]! [html[lang=fa][data-theme=mario]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa][data-theme=mario]_&_h3]:font-black! [html[lang=fa][data-theme=mario]_&_h3]:tracking-[normal]!"}><span className={"eyebrow inline-flex items-center gap-[10px] [font-family:var(--font-mono)] text-[10px] tracking-[.12em] font-bold [color:var(--accent)] [text-transform:uppercase] leading-[1.6] [html[data-theme=mario]_&]:[color:#c13f47] [html[data-theme=mario]_&]:font-black text-[11px] font-extrabold [html[lang=fa]_&]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&]:font-[750]! [html[lang=fa]_&]:tracking-[normal]!"}>{t('common.customize')}</span><h3>{t('certificates.emptyTitle')}</h3><p>{t('certificates.emptyDesc')}</p><div className={"file-path-pill flex items-center gap-[9px] p-[10px_12px] [border:1px_solid_var(--border-strong)] [background:var(--surface-muted)] [color:var(--accent)] rounded-[8px] [font:800_11px_var(--font-mono)] max-w-[100%] [overflow-wrap:anywhere] [html[data-theme=mario]_&]:[border:3px_solid_#342b46] [html[data-theme=mario]_&]:rounded-[1px] [html[data-theme=mario]_&]:[background:#ffe8a0] [html[data-theme=mario]_&]:[color:#9d383d] [html[data-theme=mario]_&]:[box-shadow:3px_3px_#342b46] max-[380px]:text-[9px]"}><Icon name="file" size={16}/>src/data/certificates.json<Icon name="arrowUp" size={14}/></div><small>{t('certificates.sample')}</small></div>
    </div>}
  </section></PageShell>;
}
