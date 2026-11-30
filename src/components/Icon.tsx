import { tw } from "../lib/twClasses";
import type React from 'react';

const shapes: Record<string, string> = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z"/><path d="M9 21v-8h6v8"/>',
  projects: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4"/>',
  about: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  socials: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.2M8.7 13.4l6.6 4.2"/>',
  certificates: '<path d="M12 3 3.5 7v5c0 5 3.7 8.3 8.5 9 4.8-.7 8.5-4 8.5-9V7L12 3Z"/><path d="m8.7 12 2.2 2.2 4.5-4.5"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  arrowUp: '<path d="M5 19 19 5M7 5h12v12"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.6 3 14.4 0 18M12 3c-3 3.6-3 14.4 0 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M5 5 19 19M19 5 5 19"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 15a8 8 0 0 1-11-11 8.3 8.3 0 1 0 11 11Z"/>',
  move: '<path d="M12 2v20m0-20L8 6m4-4 4 4m-4 16-4-4m4 4 4-4"/>',
  zap: '<path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>',
  sparkles: '<path d="m12 2 1.6 5.4L19 9l-5.4 1.6L12 16l-1.6-5.4L5 9l5.4-1.6L12 2ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16ZM4 15l.7 1.3L6 17l-1.3.7L4 19l-.7-1.3L2 17l1.3-.7L4 15Z"/>',
  code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/>',
  external: '<path d="M12 5h7v7m0-7-9 9"/><path d="M19 13v6H5V5h6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  file: '<path d="M13 3H5v18h14V9l-6-6Z"/><path d="M13 3v6h6M8 14h8m-8 4h5"/>',
  monitor: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 22h8m-4-4v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.09.67-3.74-1.31-3.74-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.7.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.22.71-1.5-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.29-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.62 1.53.23 2.65.12 2.94.71.78 1.14 1.77 1.14 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.03.76 2.07v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>',
  linkedin: '<path fill="currentColor" stroke="none" d="M4.98 3.5a2.49 2.49 0 1 1-4.98 0 2.49 2.49 0 0 1 4.98 0ZM.4 8h4.2v15H.4V8Zm6.6 0h4.03v2.05h.06c.56-1.06 1.93-2.3 3.97-2.3 4.25 0 5.04 2.8 5.04 6.44V23h-4.2v-7.81c0-1.86-.03-4.26-2.6-4.26-2.6 0-3 2.03-3 4.12V23H7V8Z" transform="translate(1.7 0) scale(.97)"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01" stroke-width="2.5"/>',
  telegram: '<path d="m22 3-3.7 18-6.3-5-3.1 2.8.9-5.8L3 10.7 22 3Z"/><path d="m9.8 13 8.5-6"/>',
  email: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
  figma: '<rect x="7" y="2" width="5" height="6" rx="2.5"/><rect x="12" y="2" width="5" height="6" rx="2.5"/><rect x="7" y="8" width="5" height="6" rx="2.5"/><circle cx="14.5" cy="11" r="2.5"/><rect x="7" y="14" width="5" height="6" rx="2.5"/>',
  react: '<circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.4"/><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(120 12 12)"/>',
  responsive: '<rect x="2" y="4" width="15" height="12" rx="2"/><path d="M5 20h9m-4-4v4"/><rect x="17" y="9" width="5" height="11" rx="1"/>',
  git: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 7v10M6 8c0 4 12-1 12 1"/>',
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function Icon({ name, size = 20, className = '' }: IconProps) {
  if (name === 'mushroom') return (
    <svg className={tw(`icon icon-mushroom ${className}`)} width={size} height={size} viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#e6464d" d="M7 3h10v2h3v3h2v6H2V8h2V5h3z" />
      <path fill="#fff8e9" d="M8 5h3v4H8zM16 7h3v4h-3zM4 11h3v3H4zM17 11h3v3h-3z" />
      <path fill="#fff1c9" d="M5 14h14v4h-3v3H8v-3H5z" />
      <path fill="#31283a" d="M9 15h2v4H9zM14 15h2v4h-2z" />
    </svg>
  );
  // The paths here are authored in this repository, never interpolated from JSON.
  return <svg className={tw(`icon ${className}`)} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: shapes[name] ?? shapes.sparkles }} />;
}

export function SkillIcon({ name, color }: { name: string; color?: string }) {
  const safeColor = /^#[0-9a-fA-F]{3,8}$/.test(color ?? '') ? color : '#8b67ee';
  const labels: Record<string,string> = { html: '5', css: '3', js: 'JS', ts: 'TS', vite: 'V' };
  return <span className={"skill-icon w-[23px] h-[23px] grid [place-items:center]"} style={{ color: safeColor }}>{name in shapes ? <Icon name={name} size={24} /> : <span className={"tech-letter [font:900_13px_var(--font-mono)] tracking-[-.1em] [color:var(--tech-color)]"} style={{ '--tech-color': safeColor } as React.CSSProperties}>{labels[name] ?? '✦'}</span>}</span>;
}
