import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const portfolioUrl =
  'https://phenomenal-paletas-c11d4d.netlify.app/';

const repositoryUrl =
  'https://github.com/zartoshtdev/ar-portfolio';

const technologies = [
  {name: 'React 19', icon: 'react', short: 'R'},
  {name: 'TypeScript', icon: 'typescript', short: 'TS'},
  {name: 'Tailwind CSS', icon: 'tailwindcss', short: 'TW'},
  {name: 'Vite', icon: 'vite', short: 'V'},
  {name: 'HTML5 Canvas', icon: 'html5', short: '2D'},
  {name: 'CSS Animation', icon: 'css', short: 'CSS'},
  {name: 'Git', icon: 'git', short: 'GIT'},
  {name: 'Netlify', icon: 'netlify', short: 'N'},
  {name: 'Game Physics', icon: '', short: 'PHY'},
  {name: 'Pixel Art', icon: '', short: 'PX'},
  {name: 'Web APIs', icon: '', short: 'API'},
];

export function PortfolioTechBadges({
  compact = false
}: {
  compact?: boolean
}) {
  const [failed, setFailed] = useState<string[]>([]);

  const items = compact
    ? technologies.slice(0, 6)
    : technologies;

  return (
    <div className={`bardia-tech-badges hamkar-tech ${compact ? 'is-compact' : ''}`}>
      {items.map(item => (
        <span
          key={item.name}
          title={item.name}
          className="hamkar-tech-badge"
        >
          <span className="bardia-tech-icon">
            {item.icon && !failed.includes(item.name) ? (
              <img
                src={`/assets/tech/${item.icon}.svg`}
                alt=""
                loading="lazy"
                onError={() => setFailed(previous => [
                  ...previous, item.name
                ])}
              />
            ) : (
              <span className="bardia-tech-monogram">
                {item.short}
              </span>
            )}
          </span>

          {!compact && <span>{item.name}</span>}
        </span>
      ))}
    </div>
  );
}

const worlds = [
  {
    number: '01 / LIGHT',
    color: '#b59aeb',
    en: 'The Minimal World',
    fa: 'دنیای مینیمال',
    textEn: 'Clarity, typography and visual balance create a refined professional experience. The interface emphasizes content rather than decoration.',
    textFa: 'خوانایی، تایپوگرافی و تعادل بصری برای ایجاد تجربه‌ای حرفه‌ای که تمرکز آن بر محتوا است.'
  },
  {
    number: '02 / GITHUB',
    color: '#9164ee',
    en: 'The Developer World',
    fa: 'دنیای توسعه‌دهنده',
    textEn: 'A dark, violet-accented environment inspired by developer tools, code and modern technical interfaces.',
    textFa: 'محیطی تاریک با رنگ‌های بنفش، الهام‌گرفته از ابزارهای توسعه‌دهندگان، کدنویسی و رابط‌های مدرن.'
  },
  {
    number: '03 / RETRO',
    color: '#e7aa45',
    en: 'The Arcade World',
    fa: 'دنیای بازی کلاسیک',
    textEn: 'A living pixel-art platformer demonstrates creative coding, real-time rendering, physics and animation directly inside the portfolio.',
    textFa: 'یک بازی دوبعدی پیکسلی زنده که کدنویسی خلاقانه، رندر زمان واقعی، فیزیک و انیمیشن را مستقیماً در پورتفولیو نمایش می‌دهد.'
  }
];

const engine = [
  {
    en: 'Custom Canvas game engine',
    fa: 'موتور بازی اختصاصی Canvas',
    textEn: 'Built with TypeScript and the native Canvas 2D API without an external game engine. Simulation, rendering, terrain, enemies and character artwork are separated into dedicated modules.',
    textFa: 'توسعه با TypeScript و Canvas 2D بدون موتور بازی خارجی. شبیه‌سازی، رندر، زمین، دشمنان و طراحی شخصیت در ماژول‌های مستقل قرار دارند.'
  },
  {
    en: 'Real-time game loop',
    fa: 'حلقه اجرای زمان واقعی',
    textEn: 'requestAnimationFrame drives the rendering loop. Delta time is capped at 35 milliseconds and subdivided into simulation steps of approximately 17 milliseconds or less for more stable movement.',
    textFa: 'حلقه رندر با requestAnimationFrame اجرا می‌شود. زمان بین فریم‌ها به ۳۵ میلی‌ثانیه محدود شده و به گام‌های شبیه‌سازی حدود ۱۷ میلی‌ثانیه یا کمتر تقسیم می‌شود.'
  },
  {
    en: 'Physics and collisions',
    fa: 'فیزیک و تشخیص برخورد',
    textEn: 'Velocity, gravity, rectangular collision detection and grounded-state checks drive jumping, landing, obstacles, moving platforms and enemy interactions.',
    textFa: 'سرعت، جاذبه، تشخیص برخورد مستطیلی و بررسی تماس با زمین برای پرش، فرود، موانع، سکوهای متحرک و تعامل با دشمنان استفاده می‌شوند.'
  },
  {
    en: 'Handcrafted pixel-art character',
    fa: 'طراحی پیکسلی اختصاصی شخصیت',
    textEn: 'The character is drawn programmatically on a 36 x 46 pixel canvas. Independent arm and leg poses create running, jumping, falling, idle and damage animations.',
    textFa: 'شخصیت با کدنویسی روی یک Canvas با ابعاد ۳۶ در ۴۶ پیکسل ترسیم می‌شود. حالت‌های مستقل دست و پا انیمیشن دویدن، پرش، سقوط، ایستادن و آسیب‌دیدن را ایجاد می‌کنند.'
  },
  {
    en: 'Sprite caching and animation',
    fa: 'کش فریم‌ها و انیمیشن',
    textEn: 'Character frames are cached by pose and blink state. Previously rendered sprites are reused instead of rebuilding pixel artwork during every frame.',
    textFa: 'فریم‌های شخصیت بر اساس حالت حرکت و وضعیت پلک‌زدن کش می‌شوند تا تصاویر پیکسلی در هر فریم دوباره ساخته نشوند.'
  },
  {
    en: 'Automatic gameplay and living scenery',
    fa: 'بازی خودکار و محیط زنده',
    textEn: 'The character advances automatically through environments with coins, enemies, fireballs, hazards, respawns and layered parallax scenery.',
    textFa: 'شخصیت به‌صورت خودکار در محیط‌های مختلف با سکه‌ها، دشمنان، گلوله‌های آتشین، موانع، بازگشت به بازی و پس‌زمینه پارالاکس حرکت می‌کند.'
  },
  {
    en: 'Performance and lifecycle',
    fa: 'عملکرد و چرخه حیات',
    textEn: 'Canvas frames are rendered outside React reconciliation. The animation loop pauses when the browser tab is hidden and is cleaned up when the game unmounts. Reduced-motion preferences are respected.',
    textFa: 'فریم‌های Canvas خارج از چرخه رندر React ترسیم می‌شوند. هنگام مخفی شدن تب، انیمیشن متوقف شده و با خروج از بازی منابع مرتبط آزاد می‌شوند. تنظیمات کاهش حرکت نیز رعایت می‌شوند.'
  }
];

export default function PortfolioShowcase() {
  const {lang} = usePortfolio();
  const fa = lang === 'fa';

  const [feedback, setFeedback] = useState<
    'idle' | 'copied' | 'shared' | 'error'
  >('idle');

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setFeedback('copied');
    } catch {
      setFeedback('error');
    }
  }

  async function shareLink() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'AR - Three Worlds, One Identity',
          text: fa
            ? 'پورتفولیوی تعاملی AR'
            : 'Explore my interactive developer portfolio.',
          url: portfolioUrl
        });

        setFeedback('shared');
      } catch (error) {
        if (error instanceof Error &&
            error.name === 'AbortError') {
          return;
        }

        await copyLink();
      }
    } else {
      await copyLink();
    }
  }

  return (
    <section
      className="bardia-showcase ar-creative-showcase"
      aria-labelledby="ar-creative-title"
    >
      <header className="bardia-showcase-heading">
        <div>
          <span className="bardia-eyebrow">
            AR / CREATIVE ENGINEERING
          </span>

          <PortfolioTechBadges/>

          <h3 id="ar-creative-title">
            {fa
              ? 'سه دنیا، یک هویت؛ فراتر از یک پورتفولیو'
              : 'Three worlds. One identity. Beyond a portfolio.'}
          </h3>

          <p>
            {fa
              ? 'هدف این پروژه تنها معرفی نمونه‌کارها نیست؛ بلکه نمایش مستقیم توانایی مهندسی فرانت‌اند، طراحی تعاملی و خلاقیت است. بازدیدکننده با تغییر دنیا، نه‌تنها رنگ‌ها بلکه شخصیت، حرکت و فضای کلی رابط کاربری را تغییر می‌دهد.'
              : 'This project goes beyond presenting a collection of work. It allows visitors to experience frontend engineering, interaction design and creative coding firsthand. Each world changes the atmosphere, motion and personality of the interface, not just its colors.'}
          </p>
        </div>

        <a
          className="bardia-live"
          href={repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {fa ? 'مشاهده سورس کد' : 'View source code'}
        </a>
      </header>

      <div className="ar-world-grid">
        {worlds.map(world => (
          <article
            className="bardia-system-card ar-world-card"
            key={world.number}
          >
            <div
              className="ar-world-indicator"
              style={{backgroundColor: world.color}}
            />

            <span className="bardia-eyebrow">
              {world.number}
            </span>

            <h4>{fa ? world.fa : world.en}</h4>
            <p>{fa ? world.textFa : world.textEn}</p>
          </article>
        ))}
      </div>

      <div className="bardia-engineering">
        <h4>
          {fa
            ? 'طراحی دسته‌دنده تعاملی'
            : 'Interactive gear-shifter design'}
        </h4>

        <p>
          {fa
            ? 'یک کنترل اختصاصی سه‌حالته، تغییر دنیاها را به یک تجربه تعاملی تبدیل می‌کند. وضعیت تم از طریق React Context مدیریت می‌شود و استایل‌ها و رفتارهای اختصاصی هر دنیا متناسب با آن تغییر می‌کنند.'
            : 'A custom three-position gear shifter turns theme switching into an interaction. React Context manages the active world while theme-specific styles and behaviors transform the experience.'}
        </p>
      </div>

      <div className="bardia-gallery-heading">
        <span className="bardia-eyebrow">
          ENGINEERING / CANVAS 2D
        </span>

        <h4>
          {fa
            ? 'موتور بازی کلاسیک چگونه ساخته شد؟'
            : 'How the classic game engine was built'}
        </h4>

        <p>
          {fa
            ? 'یک پلتفرمر خودکار با الهام از بازی‌های کلاسیک؛ ساخته‌شده با کدنویسی مستقیم و نه یک انیمیشن آماده.'
            : 'A handcrafted automatic platformer inspired by classic arcade games, built through code rather than pre-rendered animation.'}
        </p>
      </div>

      <div className="ar-engine-flow" dir="ltr">
        {[
          'React',
          'Game Runtime',
          'Simulation',
          'Physics',
          'Canvas Render'
        ].map((item, index) => (
          <span key={item} className="ar-flow-item">
            {index > 0 && (
              <span aria-hidden="true">→</span>
            )}
            <code>{item}</code>
          </span>
        ))}
      </div>

      <div className="ar-engine-grid">
        {engine.map((item, index) => (
          <article
            className="bardia-system-card"
            key={item.en}
          >
            <span className="bardia-eyebrow">
              ENGINE / {String(index + 1).padStart(2, '0')}
            </span>

            <h4>{fa ? item.fa : item.en}</h4>
            <p>{fa ? item.textFa : item.textEn}</p>
          </article>
        ))}
      </div>

      <div className="bardia-engineering ar-blink-detail">
        <div>
          <span className="bardia-eyebrow">
            MICRO INTERACTION / PIXEL ART
          </span>

          <h4>
            {fa
              ? 'حتی پلک‌زدن شخصیت با کد ساخته شده است'
              : 'Even the character blinks through code.'}
          </h4>

          <p>
            {fa
              ? 'هر ۴٫۳ ثانیه، چشم شخصیت حدود ۱۲۰ میلی‌ثانیه بسته می‌شود. موتور بازی با استفاده از زمان شبیه‌سازی، حالت چشم را تعیین می‌کند. هنگام پلک‌زدن، ارتفاع ناحیه چشم از ۵ پیکسل به ۲ پیکسل تغییر می‌کند و عنبیه و مردمک ترسیم نمی‌شوند.'
              : 'Every 4.3 seconds of simulation time, the character blinks for approximately 120 milliseconds. The renderer reduces the eye region from five pixels to two and omits the iris and pupil when the eye is closed.'}
          </p>

          <p>
            {fa
              ? 'ترکیب حالت حرکت و وضعیت پلک‌زدن، کلید کش فریم شخصیت را می‌سازد. این جزئیات کوچک بدون نیاز به GIF، ویدیو یا انیمیشن آماده به شخصیت جان می‌دهند.'
              : 'The animation pose and blink state form the sprite-cache key. These small procedural details bring the character to life without relying on GIFs, videos or pre-rendered animations.'}
          </p>
        </div>

        <pre className="ar-code-example" dir="ltr">
          <code>{`const blinking =
  g.time % 4.3 > 4.18;

// Cache by pose and blink state
const key = \`\${pose}:\${blink}\`;

// Draw the selected sprite
ctx.drawImage(
  marioFrame(pose, blinking),
  0, 0
);`}</code>
        </pre>

        <small>
          {fa
            ? 'نمونه خلاصه‌شده از منطق واقعی موتور بازی'
            : 'Simplified excerpt of the actual game logic'}
        </small>
      </div>

      <div className="bardia-gallery-heading">
        <h4>
          {fa
            ? 'از سورس کد تا دنیای پیکسلی'
            : 'From source code to pixel worlds'}
        </h4>

        <p>
          {fa
            ? 'تصاویر واقعی ساختار توسعه موتور و خروجی بازی در پورتفولیو.'
            : 'Real screenshots of the development structure and the rendered arcade experience.'}
        </p>
      </div>

      <div className="ar-creative-gallery">
        <figure className="bardia-shot ar-code-shot">
          <a
            href="/assets/projects/ar-portfolio/engine-code.webp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/assets/projects/ar-portfolio/engine-code.webp"
              alt={fa ? 'سورس موتور بازی' : 'Game engine source code'}
              width={1715}
              height={841}
              loading="lazy"
            />
          </a>

          <figcaption>
            {fa
              ? 'ساختار ماژول‌ها و توسعه موتور بازی'
              : 'Modular game-engine development'}
          </figcaption>
        </figure>

        <figure className="bardia-shot ar-game-shot">
          <a
            href="/assets/projects/ar-portfolio/retro-game.webp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/assets/projects/ar-portfolio/retro-game.webp"
              alt={fa ? 'شخصیت پیکسلی بازی' : 'Retro pixel-art character'}
              width={490}
              height={747}
              loading="lazy"
            />
          </a>

          <figcaption>
            {fa
              ? 'شخصیت، محیط و جزئیات بازی'
              : 'Character, scenery and pixel-art details'}
          </figcaption>
        </figure>
      </div>

      <div className="ar-share-panel">
        <div>
          <span className="bardia-eyebrow">
            OPEN SOURCE / SHARE
          </span>

          <h4>
            {fa
              ? 'این تجربه را به اشتراک بگذارید'
              : 'Share the experience'}
          </h4>

          <p>
            {fa
              ? 'سورس پروژه را بررسی کنید یا لینک پورتفولیو را با دیگران به اشتراک بگذارید.'
              : 'Explore the source code or share the portfolio with someone who appreciates creative frontend development.'}
          </p>
        </div>

        <div className="ar-share-actions">
          <a
            className="bardia-live"
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {fa ? 'مشاهده سورس کد' : 'View source code'}
          </a>

          <button
            className="bardia-live ar-share-button"
            type="button"
            onClick={copyLink}
          >
            {feedback === 'copied'
              ? (fa ? 'لینک کپی شد' : 'Link copied!')
              : (fa ? 'کپی لینک پورتفولیو' : 'Copy portfolio link')}
          </button>

          <button
            className="bardia-live ar-share-button"
            type="button"
            onClick={shareLink}
          >
            {fa ? 'اشتراک‌گذاری' : 'Share portfolio'}
          </button>
        </div>

        <div role="status" aria-live="polite">
          {feedback === 'copied' && (
            <p>{fa ? 'لینک در حافظه کپی شد.' : 'Link copied to clipboard.'}</p>
          )}

          {feedback === 'shared' && (
            <p>{fa ? 'اشتراک‌گذاری انجام شد.' : 'Portfolio shared.'}</p>
          )}

          {feedback === 'error' && (
            <div>
              <p>
                {fa
                  ? 'کپی خودکار ممکن نبود؛ لینک زیر را دستی کپی کنید.'
                  : 'Automatic copying is unavailable. Copy the link below.'}
              </p>

              <input
                className="ar-share-url"
                aria-label={fa ? 'لینک پورتفولیو' : 'Portfolio URL'}
                dir="ltr"
                readOnly
                value={portfolioUrl}
                onFocus={event => event.currentTarget.select()}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}