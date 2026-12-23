import { useLocation } from 'react-router';
import siteConfig from '../site-config.json';
import { translations } from './translations.ts';

export type Lang = keyof typeof translations;

export const SITE_URL = 'https://hatsura.dev';

/** Splits "/ja/projects/" into its language and its language-independent page path, "/projects". */
export function parsePath(pathname: string): { lang: Lang; page: string } {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/ja') return { lang: 'ja', page: '/' };
  if (path.startsWith('/ja/')) return { lang: 'ja', page: path.slice(3) };
  return { lang: 'en', page: path };
}

export function localizePath(path: string, lang: Lang) {
  if (lang === 'en') return path;
  return path === '/' ? '/ja' : `/ja${path}`;
}

export function useLanguage() {
  const { lang, page } = parsePath(useLocation().pathname);
  return {
    lang,
    t: translations[lang],
    localePath: (path: string) => localizePath(path, lang),
    switchLanguageUrl: localizePath(page, lang === 'ja' ? 'en' : 'ja'),
  };
}

/** site-config.json with every `{ en, ja }` text resolved to the current language. */
export function useSiteConfig() {
  const { lang } = useLanguage();
  const localize = <T extends { title: Record<Lang, string>; description: Record<Lang, string> }>(
    items: T[]
  ) => items.map(i => ({ ...i, title: i.title[lang], description: i.description[lang] }));

  return {
    siteLinks: siteConfig['site-links'],
    projects: localize(siteConfig.projects),
    hosted: localize(siteConfig.hosted),
    games: localize(siteConfig.games),
    teams: localize(siteConfig.teams),
  };
}
