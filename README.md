# NowaNews

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://nowanews.vercel.app)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow)](./LICENSE)

**Live demo:** [https://nowanews.vercel.app](https://nowanews.vercel.app)

NowaNews is a responsive news aggregator built with React Router in framework mode. It shows a highlighted recent-news hero, category feeds, and debounced search across all articles or inside the selected category.

## Screenshots

### Home page

![NowaNews home page](docs/screenshots/homepage.png)

### Business category page

![NowaNews business category page](docs/screenshots/business-category.png)

## Features

- Server-side rendering with React Router framework mode
- Recent news hero section and category previews on the home page
- Dedicated pages for `ai`, `business`, `culture`, `entertainment`, and `health`
- Debounced search with “load more” pagination and optional category filtering
- Image loading fallbacks and a dark-mode-aware responsive UI
- Per-page SEO metadata with custom titles, descriptions, canonical URLs, and Open Graph images for every route
- API credentials are kept server-side and exposed through local API routes only

## SEO

SEO is configured for every page, not only for the root layout. Each route module exports its own `meta` function with a unique title, description, canonical URL, Open Graph tags, and Twitter card tags.

| Page | Route | Open Graph image |
| --- | --- | --- |
| Home | `/` | `public/og/homepage.png` |
| AI | `/category=ai` | `public/og/ai-category.png` |
| Business | `/category=business` | `public/og/business-category.png` |
| Culture | `/category=culture` | `public/og/culture-category.png` |
| Entertainment | `/category=entertainment` | `public/og/entertainment-category.png` |
| Health | `/category=health` | `public/og/health-category.png` |

Generated tags include:

- `title` and `meta name="description"`
- `meta name="theme-color"`
- `link rel="canonical"`
- `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, and `og:image:alt`
- `twitter:card`, `twitter:title`, `twitter:description`, and `twitter:image`

The shared logic lives in `src/shared/lib/seo/createPageMeta.ts` and `src/shared/lib/seo/categoryMeta.ts`. The production domain is defined in `src/shared/constants/seo.ts`; update `SITE_URL` there when deploying to another domain.

Open Graph images are served from `public/og/`. After changing them, redeploy the app so the new images become publicly available.

## Tech stack

- React 19, React Router 8 (framework mode / SSR)
- TypeScript (strict mode)
- Zustand for client state
- Tailwind CSS v4
- Vite
- Noozra News API
- Docker / Node.js for deployment

## Project structure

The codebase follows a Feature-Sliced Design-inspired structure:

```txt
src/
  app/        # app entry, root layout, routes, API resource routes
  pages/      # route-level pages
  widgets/    # large composite blocks (header, footer, hero, sections)
  features/   # user-facing features (search behavior, section headers)
  entities/   # reusable domain entities and UI (article, news cards, stores)
  shared/     # utilities, constants, reusable UI, assets
```

Root-level asset folders:

```txt
docs/screenshots/   # screenshots used in this README
public/og/          # publicly served Open Graph images
```

## Getting started

### Prerequisites

- Node.js 22+ (Node 24 or newer recommended; Docker image uses Node 24)
- npm
- A Noozra API key

### Installation

```bash
npm install
```

Copy the environment example and fill in your API key:

```bash
cp .env.example .env
```

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NOOZRA_API_KEY` | Yes | Bearer token used only by server-side API routes. Never expose it with a `VITE_` prefix. |
| `NOOZRA_API_BASE_URL` | No | Upstream API base URL. Defaults to `https://noozra.com/api`. |

How to get a key:

1. Open the Noozra API provider documentation/account page.
2. Create or copy an API key.
3. Put it into `.env` locally, or into your hosting provider’s environment variables (for example Vercel -> Project Settings -> Environment Variables).

`.env` is gitignored. Do not commit API keys.

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production build

```bash
npm run build
npm run start
```

### Typecheck

```bash
npm run typecheck
```

### Docker

```bash
docker build -t nowanews .
docker run --env-file .env -p 3000:3000 nowanews
```

## Deployment

The production app is deployed on Vercel: [https://nowanews.vercel.app](https://nowanews.vercel.app).

To deploy your own copy:

1. Push the repository to GitHub/GitLab.
2. Import it in Vercel as a framework project.
3. Add `NOOZRA_API_KEY` (and optionally `NOOZRA_API_BASE_URL`) to Environment Variables.
4. Use the standard React Router commands: `npm run build` and `npm run start`.
5. Redeploy after changing environment variables.

## Known limitations

- The app depends on a third-party news API; availability, rate limits, and article quality are outside this project’s control.
- Articles open on the original publisher website; the app does not host article content.
- Search is client-triggered and not persisted in the URL.
- There is no authentication, personalization, or saved-articles feature yet.
- Category routes use the current `/category=<name>` format for compatibility with the existing deployment.

## API flow

The browser never receives the Noozra API token:

```txt
Browser -> /api/articles|/api/search (React Router server route)
        -> Noozra API (Authorization header added server-side)
```

## License

[MIT](./LICENSE)
