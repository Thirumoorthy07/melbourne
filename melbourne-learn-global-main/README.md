# Melbourne English Academy — Website

Marketing website for **Melbourne English Academy (MEA)**, built with TanStack Start, React 19, Tailwind CSS v4, and shadcn/ui.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) |
| Animations | [Motion (Framer Motion)](https://motion.dev) |
| State / Data | [TanStack Query](https://tanstack.com/query) |
| Build | [Vite](https://vitejs.dev) + Nitro |
| Package manager | [Bun](https://bun.sh) |

---

## Local Development

```bash
# Install dependencies
npm install
# or
bun install

# Start the dev server
npm run dev
```

The app runs at `http://localhost:3000` by default.

---

## Build

```bash
npm run build
```

Output lands in `.output/public/` (static assets) and `.output/server/` (SSR bundle).

---

## Deployment — Netlify

This project is configured to deploy to **Netlify** as an SPA via `netlify.toml`.

### One-click via Netlify UI

1. Push the repo to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Connect your GitHub repo.
4. Netlify auto-detects `netlify.toml` — no manual settings needed.
5. Click **Deploy site**.

### CLI deploy

```bash
# Install Netlify CLI once
npm install -g netlify-cli

# Login
netlify login

# Deploy a preview
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Build settings (auto-detected from netlify.toml)

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `.output/public` |
| Node version | 20 |

No environment variables are required for deployment. See `.env.example` if any are added in future.

---

## Project Structure

```
src/
  assets/          # Images and static media
  components/      # UI components (site sections + shadcn primitives)
  lib/             # Utilities and helpers
  routes/          # File-based TanStack Router routes
    __root.tsx     # Root layout (SSR shell, QueryClient, Toaster)
    index.tsx      # Homepage ( / )
  router.tsx       # Router factory
  start.ts         # Client bootstrap entry
  server.ts        # SSR server entry (Cloudflare Worker compatible)
public/            # Static files served as-is (favicon, robots.txt)
netlify.toml       # Netlify build + routing config
vite.config.ts     # Vite / TanStack Start build config
```

---

## Connected to Lovable

This project was scaffolded with [Lovable](https://lovable.dev). Changes pushed to the connected branch sync back to the Lovable editor automatically. Avoid force-pushing or rewriting published git history to keep that sync healthy.
