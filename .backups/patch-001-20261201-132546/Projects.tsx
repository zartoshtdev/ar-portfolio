import { tw } from "../lib/twClasses";
import { useState } from 'react';
import type React from 'react';
import { projects, safeExternalUrl } from '../lib/data';
import { usePortfolio } from '../context/PortfolioContext';
import type { Project } from '../lib/types';
import Icon from '../components/Icon';
import ProjectArt from '../components/ProjectArt';
import { Badge, ExternalOrDisabled, PageShell, SampleNotice, SectionHeader } from '../components/PageShell';

// BARDIA_INLINE_CASE_STUDY_BEGIN
type Localized = { fa: string; en: string };
type Tech = { name: string; logo: string; color: string; short?: string };
type SystemPart = {
  number: string;
  heading: Localized;
  text: Localized;
  points: Localized[];
};

const label = (item: Localized, fa: boolean) => (fa ? item.fa : item.en);
const tech = (name: string, logo: string, color: string, short?: string): Tech => ({ name, logo, color, short });

// Brand icons use Simple Icons. For a tool without a published icon (or
// when the CDN is unavailable), a readable abbreviation remains visible.
function TechMark({ item }: { item: Tech }) {
  const [unavailable, setUnavailable] = useState(false);
  return (
    <span className="bardia-tech-icon" style={{ color: `#${item.color}` }} aria-hidden="true">
      {item.logo && !unavailable ? (
        <img
          src={`https://cdn.simpleicons.org/${item.logo}/${item.color}`}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setUnavailable(true)}
        />
      ) : <span className="bardia-tech-monogram">{item.short ?? item.name.slice(0, 2).toUpperCase()}</span>}
    </span>
  );
}

const featuredTech: Tech[] = [
  tech('Next.js', 'nextdotjs', '111111', 'N'),
  tech('React', 'react', '149ECA'),
  tech('TypeScript', 'typescript', '3178C6'),
  tech('Tailwind CSS', 'tailwindcss', '06B6D4'),
  tech('RTK Query', 'redux', '764ABC'),
  tech('Axios', 'axios', '5A29E4'),
  tech('TanStack Query', 'reactquery', 'FF4154'),
  tech('React Hook Form', 'reacthookform', 'EC5990'),
  tech('Zod', 'zod', '3068B7'),
  tech('Node.js', 'nodedotjs', '339933'),
  tech('NestJS', 'nestjs', 'E0234E'),
  tech('PostgreSQL', 'postgresql', '4169E1'),
  tech('SQL', '', '4169E1', 'SQL'),
  tech('OpenAPI', 'openapiinitiative', '6BA539', 'API'),
  tech('Docker', 'docker', '2496ED'),
];

function BardiaTechBadges({
  compact = false
}: {
  compact?: boolean
}) {
  return (
    <div
      className={'bardia-tech-badges' + (compact ? ' is-compact' : '')}
      aria-label="Bardia Shop technologies"
    >
      {featuredTech.map(item => (
        <span
          key={item.name}
          title={item.name}
          aria-label={item.name}
          className="bardia-featured-tech"
        >
          <TechMark item={item}/>
          {!compact && (
            <span className="bardia-tech-label">
              {item.name}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

const systemParts: SystemPart[] = [
  {
    number: '01 / STOREFRONT',
    heading: { fa: 'کلاینت فروشگاه', en: 'Customer storefront' },
    text: {
      fa: 'رابط فارسی و RTL برای کشف محصولات، فیلترهای پویا، سبد مهمان و مسیر ثبت سفارش؛ یک اپلیکیشن مستقل از ادمین و بک‌اند.',
      en: 'A standalone Persian RTL storefront for product discovery, faceted search, guest carts, and checkout.',
    },
    points: [
      { fa: 'نمایش کاتالوگ، برندها، دسته‌بندی‌ها و فیلترهای محصولات', en: 'Catalog, brands, categories, and faceted product search' },
      { fa: 'مدیریت سبد خرید مهمان و ارتباط با API', en: 'Guest cart and API integration' },
      { fa: 'رابط راست‌به‌چپ و طراحی واکنش‌گرا', en: 'RTL layout and responsive design' },
    ],
  },
  {
    number: '02 / ADMIN',
    heading: { fa: 'پنل مدیریت', en: 'Administration dashboard' },
    text: {
      fa: 'محیط مدیریت مستقل برای محصولات، سفارش‌ها، انبار، مقالات و گردش‌کارهای فروشگاه؛ با رابط کاملاً فارسی.',
      en: 'An independent Persian admin workspace for products, orders, stock, articles, and store workflows.',
    },
    points: [
      { fa: 'محصولات، دسته‌بندی‌ها، برندها، ویژگی‌ها و تنوع‌ها', en: 'Products, categories, brands, attributes, and variants' },
      { fa: 'جست‌وجو و پیگیری سفارش، موجودی و گردش انبار', en: 'Order search, stock management, and inventory history' },
      { fa: 'مدیریت محتوای وبلاگ و جریان تولید مقاله', en: 'Editorial management and AI-content workflows' },
    ],
  },
  {
    number: '03 / BACKEND',
    heading: { fa: 'بک‌اند و API', en: 'Backend API and business logic' },
    text: {
      fa: 'سرویس مستقل مبتنی بر NestJS و PostgreSQL با اعتبارسنجی، تراکنش‌ها، منطق رزرو کالا و Worker مقالات.',
      en: 'An independent NestJS/PostgreSQL service for validation, transactions, stock reservations, and editorial jobs.',
    },
    points: [
      { fa: 'موجودی سری‌محور، تخصیص FEFO و رزرو کالا', en: 'Lot-level inventory, FEFO allocation, and stock reservations' },
      { fa: 'OTP و نهایی‌سازی سفارش با کلید idempotency', en: 'OTP and idempotent order finalization' },
      { fa: 'Migrationهای SQL و Worker مستقل مقالات', en: 'SQL migrations and a dedicated editorial worker' },
    ],
  },
];

const engineeringNotes: Localized[] = [
  {
    fa: 'تفکیک فروشگاه، ادمین و بک‌اند در سه مخزن مستقل، با ارتباط از طریق API.',
    en: 'Separate storefront, admin, and backend repositories communicating through APIs.',
  },
  {
    fa: 'محاسبه قیمت و کنترل موجودی در سمت سرور، به‌جای اتکا به داده ارسالی مرورگر.',
    en: 'Server-side pricing and inventory checks rather than trusting browser-supplied values.',
  },
  {
    fa: 'مدیریت سری کالا و تاریخ انقضا، رزرو موجودی و جلوگیری از ثبت سفارش تکراری.',
    en: 'Lot and expiry tracking, stock reservations, and safeguards against duplicate orders.',
  },
  {
    fa: 'ماژول مستقل مدیریت محتوا با پشتیبانی از صف پردازش مقاله و انتشار زمان‌بندی‌شده.',
    en: 'An editorial module with queued article processing and scheduled publication.',
  },
];

const screenshots = [
  {
    src: '/assets/projects/bardia-shop/storefront.webp',
    fa: 'صفحه اصلی فروشگاه',
    en: 'Storefront home page',
    width: 1870, height: 871,
  },
  {
    src: '/assets/projects/bardia-shop/admin-dashboard.webp',
    fa: 'داشبورد مدیریت فروشگاه',
    en: 'Store administration dashboard',
    width: 1902, height: 873,
  },
  {
    src: '/assets/projects/bardia-shop/admin-orders.webp',
    fa: 'صفحه جست‌وجو و پیگیری سفارش‌ها',
    en: 'Order search and management screen',
    width: 1877, height: 755,
  },
  {
    src: '/assets/projects/bardia-shop/backend-code.webp',
    fa: 'نمایی از کد سرویس سبد خرید در بک‌اند',
    en: 'A look at backend cart-service code',
    width: 1705, height: 843,
  },
] as const;

const repositories = [
  { fa: 'کد فروشگاه', en: 'Storefront source', href: 'https://github.com/zartoshtdev/bardia-shop-client' },
  { fa: 'کد پنل مدیریت', en: 'Admin source', href: 'https://github.com/zartoshtdev/bardia-shop-admin' },
  { fa: 'کد بک‌اند', en: 'Backend source', href: 'https://github.com/zartoshtdev/bardia-shop-backend' },
] as const;

function BardiaShowcase() {
  const { lang } = usePortfolio();
  const fa = lang === 'fa';


  return (
    <section className="bardia-showcase" aria-labelledby="bardia-showcase-title">
      <header className="bardia-showcase-heading">
        <div>
          <span className="bardia-eyebrow">BARDIA SHOP / PROJECT CASE STUDY</span>
          <BardiaTechBadges/>
          <h3 id="bardia-showcase-title">
            {fa ? 'بردیا شاپ؛ یک فروشگاه با سه بخش مستقل' : 'Bardia Shop: one platform, three independent parts'}
          </h3>
          <p>
            {fa
              ? 'یک پروژه واقعی فروشگاهی با رابط فارسی، پنل مدیریت مجزا و بک‌اند اختصاصی. در ادامه معماری، امکانات و تصاویر واقعی هر بخش را می‌بینید.'
              : 'A real e-commerce platform with a Persian storefront, a separate admin workspace, and a dedicated backend. Explore its architecture, features, and real screenshots.'}
          </p>
        </div>
        <a className="bardia-live" href="https://bardiya.shop" target="_blank" rel="noopener noreferrer">
          {fa ? 'مشاهده فروشگاه' : 'Live storefront'} ↗
        </a>
      </header>

      <div className="bardia-system-grid">
        {systemParts.map((part) => (
          <article className="bardia-system-card" key={part.number}>
            <span className="bardia-system-number">{part.number}</span>
            <h4>{label(part.heading, fa)}</h4>
            <p>{label(part.text, fa)}</p>
            <ul className="bardia-detail-list">
              {part.points.map((point) => <li key={point.en}>{label(point, fa)}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="bardia-engineering">
        <h4>{fa ? 'نکات فنی برجسته' : 'Engineering highlights'}</h4>
        <ul className="bardia-detail-list bardia-highlights">
          {engineeringNotes.map((note) => <li key={note.en}>{label(note, fa)}</li>)}
        </ul>
      </div>

      <div className="bardia-gallery-heading">
        <h4>{fa ? 'گالری تصاویر واقعی پروژه' : 'Real project gallery'}</h4>
        <p>{fa ? 'هر تصویر کاملاً در قاب قرار می‌گیرد؛ برای مشاهده اندازه اصلی روی آن بزنید.' : 'Screenshots fit their frames without cropping. Tap one for its original size.'}</p>
      </div>
      <div className="bardia-showcase-grid">
        {screenshots.map((shot) => (
          <figure className="bardia-shot" key={shot.src}>
            <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={fa ? shot.fa : shot.en}>
              <img src={shot.src} alt={fa ? shot.fa : shot.en} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
            </a>
            <figcaption>{fa ? shot.fa : shot.en}</figcaption>
          </figure>
        ))}
      </div>

      <div className="bardia-repositories">
        <strong>{fa ? 'سورس هر سه بخش در GitHub' : 'Source repositories on GitHub'}</strong>
        <div className="bardia-repo-links">
          {repositories.map((repo) => (
            <a href={repo.href} key={repo.href} target="_blank" rel="noopener noreferrer">
              {fa ? repo.fa : repo.en} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
// BARDIA_INLINE_CASE_STUDY_END

const FILTERS = ['all', 'web', 'ui', 'creative'] as const;
type Filter = typeof FILTERS[number];

function ProjectCard({project, index}: {project: Project; index: number}) {
  const {theme, t, loc} = usePortfolio();
  return <article className={tw(`project-card ${index === 0 ? 'project-card-featured' : ''}`)} style={{'--item-index': index} as React.CSSProperties}>
    <div className={"project-visual relative min-w-0 min-h-[258px] overflow-hidden max-[620px]:min-h-[247px]"}><ProjectArt project={project}/><span className={"art-corner-index absolute z-[3] [top:17px] [right:17px] [color:#fff] [font:800_10px_var(--font-mono)] tracking-[.1em] p-[7px_10px] [border:1px_solid_rgba(255,255,255,.23)] rounded-[30px] [background:rgba(0,0,0,.2)] [backdrop-filter:blur(8px)]"}>/ {project.number || String(index + 1).padStart(2,'0')}</span></div>
    <div className={"project-info p-[25px_28px_26px] flex flex-col justify-center [&_h3]:[font-family:var(--font-display)] [&_h3]:text-[clamp(22px,2.3vw,32px)] [&_h3]:leading-[1.18] [&_h3]:tracking-[-.055em] [&_h3]:font-[850] [&_h3]:m-[13px_0_9px] [&_p]:[color:var(--subtle)] [&_p]:text-[12px] [&_p]:leading-[1.9] [&_p]:max-w-[480px] [&_p]:m-[0_0_20px] [html[data-theme=mario]_&_h3]:[font-family:var(--font-mono)] [html[data-theme=mario]_&_h3]:tracking-[-.055em] [html[data-theme=mario]_&_h3]:[color:#352b48] [html[data-theme=mario]_&_p]:[color:#4e5062] [html[data-theme=mario]_&_p]:font-[650] max-[620px]:p-[23px] max-[620px]:[&_h3]:text-[26px] max-[380px]:p-[17px] [html[data-theme=github]_&]:[background:rgba(16,14,27,.38)] [&_p]:text-[14px] [&_p]:font-semibold [html[lang=fa]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_h3]:font-extrabold! [html[lang=fa]_&_h3]:tracking-[normal]! [html[lang=fa]_&_h3]:leading-[1.55] [html[lang=fa]_&_h3]:[overflow-wrap:break-word] [html[lang=fa]_&_p]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa]_&_p]:text-[15px] [html[lang=fa]_&_p]:font-bold! [html[lang=fa]_&_p]:leading-[2] [html[lang=fa]_&_p]:tracking-[normal]! [html[data-theme=mario]_&_p]:[color:#3e374c] [html[data-theme=mario]_&_p]:font-bold [html[lang=fa][data-theme=mario]_&_h3]:[font-family:\"Vazirmatn\",_\"Noto_Sans_Arabic\",_Tahoma,_\"Segoe_UI\",_sans-serif]! [html[lang=fa][data-theme=mario]_&_h3]:font-black! [html[lang=fa][data-theme=mario]_&_h3]:tracking-[normal]! max-[620px]:[&_p]:text-[14px]"}><div className={"project-card-meta flex items-center justify-between gap-[10px] flex-wrap [font-family:var(--font-mono)] text-[9px] tracking-[.08em] [color:var(--muted)] [html[data-theme=github]_&]:pb-[13px] [html[data-theme=github]_&]:mb-[2px] [html[data-theme=github]_&]:[border-bottom:1px_solid_rgba(200,177,255,.14)] text-[11px] font-bold"}><span className={"project-code [color:var(--accent)] font-extrabold [html[data-theme=github]_&]:[font-family:var(--font-mono)] [html[data-theme=github]_&::before]:[content:'▣'] [html[data-theme=github]_&::before]:text-[12px] [html[data-theme=github]_&::before]:inline-block [html[data-theme=github]_&::before]:mr-[8px]"}>{theme === 'mario' ? `WORLD 1-${index + 1}` : `PROJECT / ${project.number || String(index + 1).padStart(2, '0')}`}</span>{project.sample && <Badge>{t('common.sample')}</Badge>}</div>
      {project.id === 'bardia-shop' && <BardiaTechBadges compact/>}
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
    {projects.some(item => item.id === 'bardia-shop') && <BardiaShowcase/>}

    {projects.some(item => item.sample) && <SampleNotice><span>{t('common.sampleNote')}</span><code>src/data/projects.json</code></SampleNotice>}
  </section></PageShell>;
}
