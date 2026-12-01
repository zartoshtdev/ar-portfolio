import { useState, useRef, useEffect } from 'react';
import type React from 'react';
import { safeExternalUrl, socials } from '../lib/data';
import type { Social } from '../lib/types';
import { usePortfolio } from '../context/PortfolioContext';
import Icon from '../components/Icon';
import { PageShell, SectionHeader } from '../components/PageShell';

function SocialCard({social, index}: {social: Social; index: number}) {
  const {t, loc, lang} = usePortfolio();

  // AR_COPY_EMAIL_V11
  const [copyState, setCopyState] = useState<
    'idle' | 'copied' | 'error'
  >('idle');

  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(copyTimer.current);
  }, []);

  async function copyEmail() {
    window.clearTimeout(copyTimer.current);

    try {
      await navigator.clipboard.writeText(social.handle);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    copyTimer.current = window.setTimeout(() => {
      setCopyState('idle');
    }, 2000);
  }

  const url = safeExternalUrl(social.url);
  const cssStyle = {
    '--social-accent': /^#[0-9a-fA-F]{3,8}$/.test(social.accent ?? '') ? social.accent : '#9070e8',
    '--item-index': index,
  } as React.CSSProperties;
  const content = <><div className={"social-card-top flex justify-between items-center gap-[10px]"}><span className={"social-brand-icon w-[57px] h-[57px] [background:var(--surface-muted)] rounded-[17px] [color:var(--social-accent)] grid [place-items:center] [border:1px_solid_var(--border)] [html[data-theme=mario]_&]:[border:3px_solid_#342b46] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[background:#f7cf65] [html[data-theme=mario]_&]:[color:#dd4a49] [html[data-theme=github]_&]:rounded-[11px]"}><Icon name={social.id} size={29}/></span><span className={"social-index [font:700_10px_var(--font-mono)] [color:var(--muted)]"}>/ {String(index+1).padStart(2,'0')}</span></div>
    <div className={"social-card-middle m-[21px_0_20px] [&_h3]:m-[0_0_4px] [&_h3]:[font:820_22px_var(--font-display)] [&_h3]:tracking-[-.04em] [&>span]:[font:650_11px_var(--font-mono)] [&>span]:[color:var(--social-accent)] [&_p]:text-[12px] [&_p]:[color:var(--subtle)] [&_p]:m-[10px_0_0] [html[data-theme=mario]_&>span]:[color:#b9384b] max-[620px]:m-[13px_0] [&_h3]:font-[850] [&_p]:text-[14px] [&_p]:font-semibold [&_p]:leading-[1.8] [html[lang=fa]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_h3]:font-extrabold! [html[lang=fa]_&_h3]:tracking-[normal]! [html[lang=fa]_&_h3]:leading-[1.55] [html[lang=fa]_&_h3]:[overflow-wrap:break-word] [html[lang=fa]_&_p]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_p]:text-[15px] [html[lang=fa]_&_p]:font-bold! [html[lang=fa]_&_p]:leading-[2] [html[lang=fa]_&_p]:tracking-[normal]! [html[lang=fa][data-theme=mario]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa][data-theme=mario]_&_h3]:font-black! [html[lang=fa][data-theme=mario]_&_h3]:tracking-[normal]! max-[620px]:[&_p]:text-[14px]"}><h3>{social.name}</h3><span>{social.handle}</span><p>{loc(social.description)}</p></div>
    <div className={"social-card-bottom flex justify-between items-center gap-[10px] mt-auto [border-top:1px_solid_var(--border)] pt-[14px] text-[10px] [color:var(--muted)] font-[750] [html[data-theme=github]_&]:[font-family:var(--font-mono)] text-[11px]"}><span>{url ? t('socials.linkReady') : t('socials.linkMissing')}</span><Icon name={url ? 'arrowUp' : 'lock'} size={18}/></div></>;
    if (social.id === 'email') {
    return (
      <div
        className="social-card flex flex-col min-h-[250px] min-w-0 p-[25px] relative rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] [html[data-theme=mario]_&]:border-4 [html[data-theme=mario]_&]:[box-shadow:6px_6px_0_#342c48] [html[data-theme=github]_&]:rounded-[12px]"
        style={cssStyle}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="grid place-items-center w-[57px] h-[57px] rounded-[var(--radius-md)] bg-[var(--surface-muted)] text-[var(--accent)] border border-[var(--border)]">
            <Icon name="email" size={29}/>
          </span>

          <span className="text-[11px] font-mono text-[var(--muted)]">
            / {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="my-5 min-w-0">
          <h3 className="text-[22px] font-extrabold mb-2">
            {social.name}
          </h3>

          <span
            dir="ltr"
            className="block text-[12px] font-mono font-bold text-[var(--accent)] select-all break-all"
          >
            {social.handle}
          </span>

          <p className="mt-3 text-[14px] font-semibold text-[var(--subtle)]">
            {loc(social.description)}
          </p>
        </div>

        <button
          type="button"
          onClick={copyEmail}
          className="ar-copy-email-button mt-auto w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-3 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-[13px] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] [html[data-theme=mario]_&]:border-[3px] [html[data-theme=mario]_&]:[box-shadow:3px_3px_0_#342c48]"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {copyState === 'copied' ? (
              <path d="m5 12 4 4L19 6"/>
            ) : (
              <>
                <rect x="8" y="8" width="12" height="12" rx="2"/>
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>
              </>
            )}
          </svg>

          <span aria-live="polite">
            {copyState === 'copied'
              ? (lang === 'fa' ? 'ایمیل کپی شد' : 'Email copied')
              : copyState === 'error'
                ? (lang === 'fa' ? 'ایمیل را دستی کپی کنید' : 'Copy email manually')
                : (lang === 'fa' ? 'کپی ایمیل' : 'Copy Email')}
          </span>
        </button>
      </div>
    );
  }

  if (url) return <a className={"social-card social-enabled flex flex-col min-h-[250px] rounded-[var(--radius-lg)] [background:var(--surface)] [border:1px_solid_var(--border)] p-[25px] [transition:transform_.28s_var(--animation-ease),border-color_.24s,box-shadow_.28s] relative overflow-hidden [&::before]:[content:''] [&::before]:absolute [&::before]:[right:-80px] [&::before]:[top:-110px] [&::before]:w-[220px] [&::before]:h-[220px] [&::before]:rounded-full [&::before]:[background:radial-gradient(circle,var(--social-accent),transparent_65%)] [&::before]:opacity-[.09] [&::before]:pointer-events-none [&.social-enabled:hover]:[transform:translateY(-6px)] [&.social-enabled:hover]:[border-color:var(--social-accent)] [&.social-enabled:hover]:[box-shadow:var(--shadow)] [&.social-enabled_.social-card-bottom]:[color:var(--social-accent)] [&.social-disabled_.social-card-bottom_svg]:opacity-[.56] [html[data-theme=mario]_&]:[background:#fff5d5] [html[data-theme=mario]_&]:[border:4px_solid_#342c48] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[box-shadow:6px_6px_0_#342c48] [html[data-theme=mario]_&.social-enabled:hover]:[box-shadow:10px_10px_0_#342c48] [html[data-theme=mario]_&.social-enabled:hover]:[transform:translate(-3px,-3px)] [html[data-theme=mario]_&_h3]:[font-family:var(--font-mono)] [html[data-theme=mario]_&_h3]:tracking-[-.055em] [html[data-theme=mario]_&_h3]:[color:#352b48] [html[data-theme=mario]_&_p]:[color:#4e5062] [html[data-theme=mario]_&_p]:font-[650] [html[lang=fa]_&::before]:[right:auto] [html[lang=fa]_&::before]:[left:-80px] max-[620px]:min-h-[211px] [html[data-theme=github]_&]:rounded-[12px] [html[data-theme=github]_&]:[border-color:rgba(194,170,232,.20)] [html[data-theme=mario]_&_p]:[color:#3e374c] [html[data-theme=mario]_&_p]:font-bold"} style={cssStyle} href={url} target={social.id === "email" ? undefined : "_blank"} rel="noopener noreferrer">{content}</a>;
  return <div className={"social-card social-disabled flex flex-col min-h-[250px] rounded-[var(--radius-lg)] [background:var(--surface)] [border:1px_solid_var(--border)] p-[25px] [transition:transform_.28s_var(--animation-ease),border-color_.24s,box-shadow_.28s] relative overflow-hidden [&::before]:[content:''] [&::before]:absolute [&::before]:[right:-80px] [&::before]:[top:-110px] [&::before]:w-[220px] [&::before]:h-[220px] [&::before]:rounded-full [&::before]:[background:radial-gradient(circle,var(--social-accent),transparent_65%)] [&::before]:opacity-[.09] [&::before]:pointer-events-none [&.social-enabled:hover]:[transform:translateY(-6px)] [&.social-enabled:hover]:[border-color:var(--social-accent)] [&.social-enabled:hover]:[box-shadow:var(--shadow)] [&.social-enabled_.social-card-bottom]:[color:var(--social-accent)] [&.social-disabled_.social-card-bottom_svg]:opacity-[.56] [html[data-theme=mario]_&]:[background:#fff5d5] [html[data-theme=mario]_&]:[border:4px_solid_#342c48] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[box-shadow:6px_6px_0_#342c48] [html[data-theme=mario]_&.social-enabled:hover]:[box-shadow:10px_10px_0_#342c48] [html[data-theme=mario]_&.social-enabled:hover]:[transform:translate(-3px,-3px)] [html[data-theme=mario]_&_h3]:[font-family:var(--font-mono)] [html[data-theme=mario]_&_h3]:tracking-[-.055em] [html[data-theme=mario]_&_h3]:[color:#352b48] [html[data-theme=mario]_&_p]:[color:#4e5062] [html[data-theme=mario]_&_p]:font-[650] [html[lang=fa]_&::before]:[right:auto] [html[lang=fa]_&::before]:[left:-80px] max-[620px]:min-h-[211px] [html[data-theme=github]_&]:rounded-[12px] [html[data-theme=github]_&]:[border-color:rgba(194,170,232,.20)] [html[data-theme=mario]_&_p]:[color:#3e374c] [html[data-theme=mario]_&_p]:font-bold"} style={cssStyle} title={t('socials.linkMissing')}>{content}</div>;
}
export default function Socials() {
  const {t} = usePortfolio();
  return <PageShell page="socials"><section className={"content-section social-section mt-[58px] max-[620px]:mt-[42px]"}><SectionHeader eyebrow={t('socials.directory')} heading={t('socials.directorySub')} note="CONNECT / AR"/>
    <div className={"social-grid grid [grid-template-columns:repeat(3,minmax(0,1fr))] gap-[18px] max-[790px]:[grid-template-columns:repeat(2,minmax(0,1fr))] max-[620px]:[grid-template-columns:1fr] max-[620px]:gap-[15px]"}>{socials.map((social,index) => <SocialCard key={social.id} social={social} index={index}/>)}</div>
  </section>
  <section className={"social-outro relative flex items-center gap-[26px] mt-[39px] [background:var(--accent-soft)] p-[30px_36px] [border:1px_solid_var(--border)] rounded-[var(--radius-lg)] overflow-hidden [&_p]:text-[14px] [&_p]:[color:var(--subtle)] [&_p]:max-w-[530px] [&_p]:leading-[1.7] [&_p]:m-[7px_0_0] [html[data-theme=mario]_&]:[background:#fff1c9] [html[data-theme=mario]_&]:[border:4px_solid_#342b46] [html[data-theme=mario]_&]:rounded-[2px] [html[data-theme=mario]_&]:[box-shadow:7px_7px_0_#342b46] [html[data-theme=mario]_&_p]:[color:#40475e] [html[lang=fa]_&_.outro-star]:ml-0 [html[lang=fa]_&_.outro-star]:mr-auto max-[620px]:p-[24px] max-[620px]:gap-[14px] [&_p]:text-[15px] [&_p]:font-semibold [&_p]:leading-[1.85] [html[lang=fa]_&_p]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_p]:text-[15px] [html[lang=fa]_&_p]:font-bold! [html[lang=fa]_&_p]:leading-[2] [html[lang=fa]_&_p]:tracking-[normal]!"}><span className={"outro-spark [color:var(--accent)]"}><Icon name="sparkles" size={42}/></span><div><span className={"eyebrow inline-flex items-center gap-[10px] [font-family:var(--font-mono)] text-[10px] tracking-[.12em] font-bold [color:var(--accent)] [text-transform:uppercase] leading-[1.6] [html[data-theme=mario]_&]:[color:#c13f47] [html[data-theme=mario]_&]:font-black text-[11px] font-extrabold [html[lang=fa]_&]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&]:font-[750]! [html[lang=fa]_&]:tracking-[normal]!"}>{t('socials.invite')}</span><p>{t('socials.inviteDesc')}</p></div><span className={"outro-star ml-auto text-[70px] leading-[1] [color:var(--accent)] opacity-[.13] max-[620px]:hidden"}>✳</span></section></PageShell>;
}
