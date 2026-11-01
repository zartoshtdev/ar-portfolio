import rawProfile from '../data/profile.json';
import rawProjects from '../data/projects.json';
import rawSkills from '../data/skills.json';
import rawSocials from '../data/socials.json';
import rawCertificates from '../data/certificates.json';
import rawTranslations from '../data/translations.json';
import type { Profile, Project, SkillGroup, Social, Certificate, Lang, Localized, Route, NavItem } from './types';

export const profile = rawProfile as Profile;
export const projects = rawProjects as Project[];
export const skills = rawSkills as SkillGroup[];
export const socials = rawSocials as Social[];
export const certificates = rawCertificates as Certificate[];
export const translations = rawTranslations as Record<Lang, Record<string, unknown>>;

export const navItems: NavItem[] = [
  { key: '/projects', path: '/projects', icon: 'projects', number: '01', descriptionKey: 'home.projectDesc' },
  { key: '/about', path: '/about', icon: 'about', number: '02', descriptionKey: 'home.aboutDesc' },
  { key: '/socials', path: '/socials', icon: 'socials', number: '03', descriptionKey: 'home.socialDesc' },
  { key: '/certificates', path: '/certificates', icon: 'certificates', number: '04', descriptionKey: 'home.certDesc' },
];

export const routeKey = (route: Route) => route === '/' ? 'home' : route.slice(1);
export const localize = (value: Localized | string | undefined, lang: Lang): string =>
  typeof value === 'string' ? value : (value?.[lang] ?? value?.en ?? '');

export const translate = (lang: Lang, key: string): string => {
  const found = key.split('.').reduce<unknown>((item, part) =>
    item && typeof item === 'object' ? (item as Record<string, unknown>)[part] : undefined,
    translations[lang]
  );
  return typeof found === 'string' ? found : key;
};

export const routes: Route[] = ['/', '/projects', '/about', '/socials', '/certificates'];
export const getRoute = (pathname: string): Route => {
  const canonical = pathname.replace(/\/+$/, '') || '/';
  return routes.includes(canonical as Route) ? canonical as Route : '/';
};

export function safeExternalUrl(raw?: string): string | null {
  if (!raw?.trim()) return null;
  if (raw.startsWith('mailto:') && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.slice(7))) return raw;
  try {
    const url = new URL(raw);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}
export function safeAssetUrl(raw?: string): string | null {
  return raw && raw.startsWith('/') && !raw.startsWith('//') && !raw.includes('..') && !/[?#]/.test(raw) ? raw : null;
}
