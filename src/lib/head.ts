import { type Lang, localizePath, parsePath, SITE_URL } from './language.ts';
import { translations } from './translations.ts';

type Tag = { tag: 'meta' | 'link'; attrs: Record<string, string> };

const metaKeys = {
  '/': ['homeTitle', 'homeDescription'],
  '/projects': ['projectsTitle', 'projectsDescription'],
  '/hire': ['hireTitle', 'hireDescription'],
  '/contact': ['contactTitle', 'contactDescription'],
} as const;

export const pagePaths = Object.keys(metaKeys) as (keyof typeof metaKeys)[];

export function getHead(pathname: string): { lang: Lang; title: string; tags: Tag[] } {
  const { lang, page } = parsePath(pathname);
  const t = translations[lang];
  const known = pagePaths.find(p => p === page);

  if (!known) {
    return {
      lang,
      title: 'Hatsura Dev',
      tags: [
        { tag: 'meta', attrs: { name: 'description', content: t.meta.siteDescription } },
        { tag: 'meta', attrs: { name: 'robots', content: 'noindex' } },
      ],
    };
  }

  const [titleKey, descriptionKey] = metaKeys[known];
  const ogTitle = `${t.meta[titleKey]} - ${t.name}`;
  const description = t.meta[descriptionKey];
  const en = SITE_URL + localizePath(page, 'en');
  const ja = SITE_URL + localizePath(page, 'ja');

  return {
    lang,
    title: ogTitle.includes('Hatsura') ? ogTitle : `${ogTitle} - Hatsura Dev`,
    tags: [
      { tag: 'meta', attrs: { name: 'description', content: description } },
      { tag: 'meta', attrs: { property: 'og:title', content: ogTitle } },
      { tag: 'meta', attrs: { property: 'og:description', content: description } },
      { tag: 'link', attrs: { rel: 'canonical', href: lang === 'ja' ? ja : en } },
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'en', href: en } },
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'ja', href: ja } },
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: en } },
    ],
  };
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function renderHead(pathname: string) {
  const { title, tags } = getHead(pathname);
  return [
    `<title>${escapeHtml(title)}</title>`,
    ...tags.map(({ tag, attrs }) => {
      const list = Object.entries(attrs).map(([key, value]) => `${key}="${escapeHtml(value)}"`);
      return `<${tag} ${list.join(' ')} data-head>`;
    }),
  ].join('\n    ');
}

/** Swaps the page-specific head tags after a client-side navigation. */
export function applyHead(pathname: string) {
  const { lang, title, tags } = getHead(pathname);
  document.documentElement.lang = lang;
  document.title = title;
  for (const old of document.head.querySelectorAll('[data-head]')) old.remove();
  for (const { tag, attrs } of tags) {
    const element = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    element.setAttribute('data-head', '');
    document.head.append(element);
  }
}
