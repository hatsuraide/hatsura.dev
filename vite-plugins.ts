import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { getIconData, iconToSVG } from '@iconify/utils';
import { Marked } from 'marked';
import type { Plugin } from 'vite';
import { handleContact } from './server/contact.ts';

const ICON_PATTERN = /\b(heroicons|line-md|lucide|simple-icons):[a-z0-9]+(?:-[a-z0-9]+)*/g;

/**
 * `virtual:icons`: only the icons mentioned in src/, so the full icon sets never reach the browser.
 * An icon name that doesn't exist fails the build.
 */
export function icons(): Plugin {
  const id = '\0virtual:icons';
  const require = createRequire(import.meta.url);

  return {
    name: 'icons',
    resolveId: source => (source === 'virtual:icons' ? id : undefined),
    load(loadId) {
      if (loadId !== id) return;

      const names = new Set<string>();
      for (const file of new Bun.Glob('src/**/*.{ts,tsx,json}').scanSync(import.meta.dirname)) {
        const path = `${import.meta.dirname}/${file}`;
        this.addWatchFile(path);
        for (const [name] of readFileSync(path, 'utf8').matchAll(ICON_PATTERN)) names.add(name);
      }

      const result: Record<string, { viewBox: string; body: string }> = {};
      for (const name of [...names].sort()) {
        const [set, icon] = name.split(':');
        const data = getIconData(require(`@iconify-json/${set}/icons.json`), icon);
        if (!data) this.error(`Unknown icon "${name}"`);
        const { attributes, body } = iconToSVG(data);
        result[name] = { viewBox: attributes.viewBox, body };
      }
      return `export default ${JSON.stringify(result)}`;
    },
  };
}

/** Turns `.md` imports into an HTML string at build time. */
export function markdown(): Plugin {
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = text.toLowerCase().trim().replace(/\s+/g, '-');
        const content = this.parser.parseInline(tokens);
        return depth === 1
          ? `<h1 id="${id}">${content}</h1>\n`
          : `<h${depth} id="${id}"><a href="#${id}">${content}</a></h${depth}>\n`;
      },
    },
  });

  return {
    name: 'markdown',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.md')) return;
      return { code: `export default ${JSON.stringify(marked.parse(code))}`, map: null };
    },
  };
}

/** Serves the contact endpoint from the Vite dev server, so `bun run dev` is all you need. */
export function contactApi(): Plugin {
  return {
    name: 'contact-api',
    configureServer(server) {
      server.middlewares.use('/api/send-contact', async (req, res) => {
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk);
        const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
        const response = await handleContact(
          new Request('http://localhost/api/send-contact', {
            method: req.method,
            body: hasBody ? Buffer.concat(chunks) : undefined,
          })
        );
        res.writeHead(response.status, Object.fromEntries(response.headers));
        res.end(await response.text());
      });
    },
  };
}
