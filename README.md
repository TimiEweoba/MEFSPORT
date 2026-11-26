# MEFSPORTS Website

Nigeria's premier football media homepage — built with Vite (vanilla JS + CSS).

## Stack
- **Vite** — build tool & dev server
- **Vanilla JS** (ES modules) — no framework overhead
- **Vanilla CSS** — full design system with custom properties

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Configuration

Before going live, update **`src/config.js`** with:
- WhatsApp channel & business URLs
- Social media handles (Instagram, Twitter, TikTok, YouTube)
- Contact email addresses

## Content

| File | What to edit |
|---|---|
| `src/data/articles.js` | Football articles |
| `src/data/fixtures.js` | Match fixtures & results |
| `src/data/products.js` | MEF Store products |
| `src/config.js` | All URLs, social links, contact info |

## Deployment

Deployed via **Vercel** — push to `main` branch to trigger auto-deploy.
