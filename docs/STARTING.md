# Starting the frontend (step-by-step)

This project is a React + TypeScript frontend built with Vite and styled with Tailwind CSS (shadcn/ui theme).

## 1) Install prerequisites

1. Install Node.js (recommended: v20.x LTS or newer).
2. Ensure `node` and `npm` are available in your terminal:

   ```bash
   node -v
   npm -v
   ```

## 2) Install dependencies

1. Open a terminal.
2. Go to the project folder (the one containing `package.json`):

   ```bash
   cd /path/to/app
   ```

3. Install dependencies:

   ```bash
   npm ci
   ```

   If `npm ci` fails because you don’t have `package-lock.json`, run:

   ```bash
   npm install
   ```

## 3) Start the dev server

1. Start Vite:

   ```bash
   npm run dev
   ```

2. Open the URL printed in the terminal (usually):

   - `http://localhost:5173/`

## 4) Common variations

### Use a different port

```bash
npm run dev -- --port 5174
```

### Expose on your network (LAN)

```bash
npm run dev -- --host
```

Then use the “Network” URL printed by Vite from another device on the same network.

## 5) Build and preview (production-like)

1. Build:

   ```bash
   npm run build
   ```

2. Preview the build locally:

   ```bash
   npm run preview
   ```

Vite typically serves preview on `http://localhost:4173/` (the exact port is shown in the terminal output).

## 6) Useful commands

```bash
# Lint the project
npm run lint
```

## 7) Troubleshooting

### Port already in use

If you see an error that the port is in use, start on a different port:

```bash
npm run dev -- --port 5174
```

### Permission / EPERM when listening on a port

If you get `EPERM` when starting the server, try a different port first, and confirm your environment allows binding to local ports.

### Dependencies won’t install

Try:

```bash
rm -rf node_modules
npm ci
```

If you are behind a proxy / restricted network, configure npm accordingly (proxy settings, registry access).

## 8) Project structure (quick map)

- `src/sections/` page sections
- `src/hooks/` custom hooks
- `src/types/` type definitions
- `src/App.jsx` root React component
- `src/main.jsx` entry point
- `src/index.css` global styles
- `vite.config.ts` Vite configuration
- `tailwind.config.js` Tailwind theme/plugins
