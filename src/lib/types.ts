export type Lang = 'en' | 'fa';
export type Theme = 'mario' | 'light' | 'github';
export type Route = '/' | '/projects' | '/about' | '/socials' | '/certificates';
export type Localized = { en: string; fa: string };
export interface FocusItem { icon: string; title: Localized; description: Localized }
export interface Profile {
  brand: string;
  displayName: Localized;
  role: Localized;
  motto: string;
  location: Localized;
  aboutIntro: Localized;
  aboutMarkdown: Localized;
  focus: FocusItem[];
}
export interface Project {
  id: string;
  number?: string;
  sample?: boolean;
  category: string;
  art?: 'dashboard' | 'commerce' | 'motion' | string;
  title: Localized;
  description: Localized;
  stack: string[];
  github?: string;
  demo?: string;
  image?: string;
}
export interface Skill {name: string; icon: string; color?: string}
export interface SkillGroup {id: string; title: Localized; skills: Skill[]}
export interface Social {id: string; name: string; handle: string; url?: string; accent?: string; description: Localized}
export interface Certificate {id: string; title: Localized; issuer: Localized; date?: string; description?: Localized; file?: string; image?: string; verify?: string}
export interface NavItem { key: Exclude<Route, '/'>; path: Route; icon: string; number: string; descriptionKey: string }
