import { join } from 'node:path';
import { handleContact } from './contact.ts';

// Bundled to dist/server.js, next to the prerendered site in dist/client.
const root = join(import.meta.dir, 'client');

// Only files that exist at startup can be served, so request paths never touch the filesystem.
const files = new Set<string>();
for (const file of new Bun.Glob('**/*').scanSync(root)) files.add(`/${file}`);
if (!files.has('/index.html')) throw new Error(`No built site in ${root}. Run "bun run build".`);

const IMMUTABLE = /^\/(assets\/|icons\/|favicon[^/]*\.ico$)/;

function serveStatic(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/index';
  const file = [pathname, `${path}.html`].find(candidate => files.has(candidate));

  if (!file) {
    return new Response(Bun.file(join(root, '404.html')), {
      status: 404,
      headers: { 'Cache-Control': 'no-cache' },
    });
  }
  return new Response(Bun.file(join(root, file)), {
    headers: {
      'Cache-Control': IMMUTABLE.test(file) ? 'public, max-age=31536000, immutable' : 'no-cache',
    },
  });
}

const server = Bun.serve({
  port: Number(process.env.PORT) || 3000,
  maxRequestBodySize: 64 * 1024,
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === '/api/send-contact') return handleContact(req);
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    return serveStatic(pathname);
  },
});

console.log(`Listening on ${server.url}`);
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, async () => {
    await server.stop();
    process.exit(0);
  });
}
