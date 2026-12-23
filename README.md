# Hatsura.dev

hatsura.dev © 2025 by Hatsura is licensed under CC BY-NC 4.0<br>
This is the source code for [hatsura.dev](https://hatsura.dev).<br>

## Development

Built with React, Vite and [Bun](https://bun.sh).

```sh
bun install
cp .example.env .env   # set DISCORD_WEBHOOK for the contact form
bun run dev            # dev server with the contact API on http://localhost:3000
bun run build          # prerender all pages and bundle the server into dist/
bun run start          # serve dist/
```

- Links, projects, games and teams: `src/site-config.json`
- Texts: `src/lib/translations.ts` and `src/content/`
