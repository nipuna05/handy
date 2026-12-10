# Handy

One app, five everyday tools for families: Fix-my-PC guide, Home Wi-Fi doctor, Bedtime story builder, Safe-internet explorer, Focus garden.

Built with Next.js (App Router). Everything runs in the browser; nothing is sent to a server.

```
npm install
npm run dev     # http://localhost:3001
```

Status: All five tools are built.

## Live site (GitHub Pages)

https://nipuna05.github.io/handy/

The workflow in `.github/workflows/pages.yml` builds the static export (`next build` with `output: 'export'`) and publishes it on every push to `main`. One-time setup: repo Settings > Pages > Source: **GitHub Actions**.
