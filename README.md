# Frontend (React + TypeScript + Vite)

## Quickstart (local development)

### 1) Prerequisites

- Node.js (recommended: v20.x LTS or newer)
- npm (comes with Node)

Verify:

```bash
node -v
npm -v
```

### 2) Install dependencies

From the repo root:

```bash
npm ci
```

If you don’t have a lockfile, use:

```bash
npm install
```

### 3) Start the dev server

```bash
npm run dev
```

Open:

- `http://localhost:5173/`

Need to run on a different port:

```bash
npm run dev -- --port 5174
```

Expose to your LAN:

```bash
npm run dev -- --host
```

## Other commands

```bash
# Production build
npm run build

# Preview the production build locally
npm run preview

# Lint
npm run lint
```

## Project notes

- Tailwind CSS is configured (with shadcn/ui theming).
- Main entry points: `index.html`, `src/main.jsx`, `src/App.jsx`.

## Theme (palette)

Current palette (source of truth is `src/index.css`):

- Background: `#F7F8F0`
- Icons: `#7AAACE`
- Buttons: `#9CD5FF`
- Sidebar: `#355872`

Tailwind convenience palettes are mapped in `tailwind.config.js` (`navy`, `teal`) so existing classes keep working.

## More detailed setup docs

See `docs/STARTING.md`.
