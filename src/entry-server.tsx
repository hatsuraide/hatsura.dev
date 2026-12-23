import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App.tsx';
import { getHead, renderHead } from './lib/head.ts';

export { pagePaths } from './lib/head.ts';
export { localizePath, SITE_URL } from './lib/language.ts';

export function render(path: string) {
  const html = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  );
  return { lang: getHead(path).lang, head: renderHead(path), html };
}
