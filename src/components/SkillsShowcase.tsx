import { useState } from 'react';
import { skills } from '../lib/data';
import type { Skill } from '../lib/types';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from './PageShell';

const INITIAL_GROUPS = 4;

/**
 * Displays locally stored, verified technology brand SVGs.
 * Non-branded React APIs reuse the React mark.
 * Technologies without a verified SVG use a text badge.
 */
function TechnologyLogo({ skill }: { skill: Skill }) {
  const [failed, setFailed] = useState(false);

  const slug = skill.icon.startsWith('tech:')
    ? skill.icon.slice(5)
    : '';

  const fallback = skill.icon.startsWith('mark:')
    ? skill.icon.slice(5)
    : skill.name.slice(0, 2).toUpperCase();

  return (
    <span
      aria-hidden="true"
      className="grid h-[36px] w-[36px] shrink-0 place-items-center rounded-[8px] border border-[#d6dae4] bg-white"
    >
      {slug && !failed ? (
        <img
          src={`/assets/tech/${slug}.svg`}
          alt=""
          loading="lazy"
          decoding="async"
          width={27}
          height={27}
          onError={() => setFailed(true)}
          className="h-[27px] w-[27px] object-contain"
        />
      ) : (
        <span
          dir="ltr"
          className="font-mono text-[10px] font-black text-[#45405b]"
        >
          {fallback}
        </span>
      )}
    </span>
  );
}

export default function SkillsShowcase() {
  const [expanded, setExpanded] = useState(false);
  const { t, loc, lang } = usePortfolio();

  const visibleGroups = expanded
    ? skills
    : skills.slice(0, INITIAL_GROUPS);

  const total = skills.reduce(
    (count, group) => count + group.skills.length,
    0
  );

  return (
    <section className="content-section skills-section mt-[58px] max-[620px]:mt-[42px]">
      <SectionHeader
        eyebrow={t('about.skills')}
        heading={t('about.skillsSub')}
        note={`TECH / ${total} SKILLS`}
      />

      <p className="mb-[22px] max-w-[740px] text-[13px] leading-[1.9] text-[var(--subtle)]">
        {lang === 'fa'
          ? 'فناوری‌ها، کتابخانه‌ها و قابلیت‌های مدرن توسعه وب، با تمرکز بر اکوسیستم React.'
          : 'Modern web technologies, libraries and development capabilities focused on the React ecosystem.'}
      </p>

      <div
        id="portfolio-skills-grid"
        className="grid grid-cols-1 items-start gap-[18px] md:grid-cols-2"
      >
        {visibleGroups.map(group => (
          <section
            key={group.id}
            aria-label={loc(group.title)}
            className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-[21px] max-[620px]:p-[16px] [html[data-theme=mario]_&]:rounded-[3px] [html[data-theme=mario]_&]:border-[4px] [html[data-theme=mario]_&]:border-[#342c48] [html[data-theme=mario]_&]:bg-[#fff5d5] [html[data-theme=mario]_&]:shadow-[5px_5px_0_#342c48]"
          >
            <div className="mb-[18px] flex items-center justify-between gap-[10px]">
              <h3 className="m-0 text-[15px] font-extrabold leading-[1.6] text-[var(--text)]">
                {loc(group.title)}
              </h3>

              <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-[9px] py-[3px] text-[11px] font-bold text-[var(--accent)]">
                {group.skills.length}
              </span>
            </div>

            <ul className="m-0 flex list-none flex-wrap gap-[9px] p-0">
              {group.skills.map(skill => (
                <li
                  key={skill.name}
                  className="inline-flex max-w-full items-center gap-[9px] rounded-[9px] border border-[var(--border)] bg-[var(--surface-muted)] px-[10px] py-[8px] [html[data-theme=mario]_&]:rounded-[3px] [html[data-theme=mario]_&]:border-[2px] [html[data-theme=mario]_&]:border-[#342c48] [html[data-theme=mario]_&]:bg-[#ffdf8e]"
                >
                  <TechnologyLogo skill={skill} />

                  <span
                    dir="auto"
                    className="min-w-0 text-[12px] font-bold leading-[1.5] text-[var(--text)] [overflow-wrap:anywhere]"
                  >
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {skills.length > INITIAL_GROUPS && (
        <div className="mt-[25px] flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="portfolio-skills-grid"
            onClick={() => {
              if (expanded) {
                // Return to the skills heading before shrinking the page.
                document.querySelector<HTMLElement>('.skills-section')
                  ?.scrollIntoView({
                    behavior: 'instant' as ScrollBehavior,
                    block: 'start',
                  });
              }

              setExpanded(value => !value);
            }}
            className="min-h-[46px] rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] px-[23px] text-[13px] font-extrabold text-[var(--text)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-[3px] focus-visible:outline-[var(--accent)] [html[data-theme=mario]_&]:rounded-[3px] [html[data-theme=mario]_&]:border-[3px] [html[data-theme=mario]_&]:border-[#342c48] [html[data-theme=mario]_&]:bg-[#ffdc76]"
          >
            {lang === 'fa'
              ? expanded
                ? 'نمایش مهارت‌های اصلی'
                : `نمایش همه ${total} مهارت`
              : expanded
                ? 'Show fewer skills'
                : `Show all ${total} skills`}
          </button>
        </div>
      )}
    </section>
  );
}
