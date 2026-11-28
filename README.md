# Miguel Dela Rosa — Portfolio

A single-page portfolio for Miguel Dela Rosa, Executive Assistant & Executive Partner. Built with React, TypeScript, Vite, and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`).

## Checks

```bash
npm run lint
npm run build
npm run preview
```

## Structure

- `src/data.ts` — all portfolio copy and structured content, plus asset imports.
- `src/theme/` — theme context, provider, persistence, and system-theme listener.
- `src/components/` — one component per section or shared concern.
- `src/assets/` — portrait and résumé PDF used by the site.

## Themes

The site supports Light, Dark, and System themes. System is used when no preference is stored; the choice is saved in `localStorage` under `theme`, and OS theme changes are applied live while System is selected.
