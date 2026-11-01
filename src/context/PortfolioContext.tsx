import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { getRoute, localize, routeKey, translate } from '../lib/data';
import type { Lang, Localized, Route, Theme } from '../lib/types';

interface PortfolioContextValue {
  theme: Theme;
  lang: Lang;
  route: Route;
  routePhase: 'idle' | 'exiting' | 'entering';
  worldTransition: boolean;
  visualTransition: boolean;
  reducedMotion: boolean;
  setTheme: (next: Theme) => void;
  setLang: (next: Lang) => void;
  navigate: (path: Route, push?: boolean) => void;
  t: (key: string) => string;
  loc: (value: Localized | string | undefined) => string;
}

const Context = createContext<PortfolioContextValue | null>(null);

function getStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try { const value = window.localStorage.getItem(key); return allowed.find(v => v === value) ?? fallback; }
  catch { return fallback; }
}
const themes: Theme[] = ['mario', 'light', 'github'];
const langs: Lang[] = ['en', 'fa'];

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, saveTheme] = useState<Theme>(() => getStored('ar-theme', themes, 'light'));
  const [lang, saveLang] = useState<Lang>(() => getStored('ar-lang', langs, 'en'));
  const [route, saveRoute] = useState<Route>(() => getRoute(window.location.pathname));
  const [routePhase, setRoutePhase] = useState<'idle' | 'exiting' | 'entering'>('idle');
  const [visualTransition, setVisualTransition] = useState(false);
  const [worldTransition, setWorldTransition] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  const timers = useRef<number[]>([]);
  const inFlight = useRef(false);
  const lastRoute = useRef<Route>(route);
  const queue = useCallback((callback: () => void, timeout: number) => {
    const timer = window.setTimeout(callback, timeout);
    timers.current.push(timer);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listener = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener?.('change', listener);
    return () => media.removeEventListener?.('change', listener);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.route = routeKey(route);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('motion-reduced', reducedMotion);
    document.body.classList.toggle('is-mario', theme === 'mario');
    const colors: Record<Theme,string> = { light: '#f7f7f4', github: '#0d0b16', mario: '#83c9f2' };
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colors[theme]);
    document.title = `${translate(lang, `nav.${routeKey(route)}`)} · AR Portfolio`;
  }, [theme, lang, route, reducedMotion]);

  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  const flashWorld = useCallback(() => {
    if (reducedMotion) return;
    setWorldTransition(true);
    queue(() => setWorldTransition(false), 850);
  }, [queue, reducedMotion]);

  const navigate = useCallback((next: Route, push = true) => {
    if (next === lastRoute.current || inFlight.current) return;
    inFlight.current = true;
    setRoutePhase(reducedMotion ? 'idle' : 'exiting');
    queue(() => {
      if (push) window.history.pushState({ path: next }, '', next);
      lastRoute.current = next;
      saveRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (theme === 'mario') flashWorld();
      setRoutePhase(reducedMotion ? 'idle' : 'entering');
      queue(() => { setRoutePhase('idle'); inFlight.current = false; }, reducedMotion ? 0 : 410);
    }, reducedMotion ? 0 : 170);
  }, [queue, theme, reducedMotion, flashWorld]);

  useEffect(() => {
    const handleBack = () => navigate(getRoute(window.location.pathname), false);
    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, [navigate]);

  const setTheme = useCallback((next: Theme) => {
    if (theme === next) return;
    saveTheme(next);
    try { window.localStorage.setItem('ar-theme', next); } catch { /* storage may be disabled */ }
    if (!reducedMotion) {
      setVisualTransition(true);
      queue(() => setVisualTransition(false), 730);
      if (next === 'mario') flashWorld();
    }
  }, [theme, reducedMotion, queue, flashWorld]);

  const setLang = useCallback((next: Lang) => {

    if (next !== 'en' && next !== 'fa') return;

    // Update document language immediately

    document.documentElement.lang = next;

    document.documentElement.dir =
      next === 'fa' ? 'rtl' : 'ltr';

    // Update React state

    saveLang(next);

    // Persist language selection

    try {
      window.localStorage.setItem('ar-lang', next);
    } catch {
      // Local storage is optional
    }

  }, []);

  useEffect(() => { document.body.classList.toggle('theme-just-switched', visualTransition); return () => document.body.classList.remove('theme-just-switched'); }, [visualTransition]);

  const t = useCallback((key: string) => translate(lang, key), [lang]);
  const loc = useCallback((value: Localized | string | undefined) => localize(value, lang), [lang]);
  const value: PortfolioContextValue = { theme, lang, route, routePhase, reducedMotion, worldTransition, visualTransition, setTheme, setLang, navigate, t, loc };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function usePortfolio() {
  const value = useContext(Context);
  if (!value) throw new Error('usePortfolio must be inside PortfolioProvider');
  return value;
}
