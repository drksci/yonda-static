# yonda-static

> Nextra 4 Static Documentation & Web Portal for [yonda.wiki](https://yonda.wiki) & [yonda.fm](https://yonda.fm).

## Overview

`yonda-static` hosts the public landing pages, user guides, developer docs, and namespace routing for the Yonda ecosystem. It is optimized for zero-cold-start deployment on **Vercel** with edge caching.

## Route Namespaces

- `/` — Google Labs minimal dark-mode landing interface
- `/about` — Platform story & mission
- `/join` — Contributor & curator onboarding
- `/guide` — Interactive tour guide, listening modes, CarPlay instructions
- `/docs/developers/*` — Developer documentation, architecture, SDKs
- `/docs/ai/*` — AI ingestion engine, RadioLab prompt structures, safety filters
- `/docs/platform/*` — Multi-tenant organization scoping, review stages
- `/docs/api/*` — API reference for coordinates, stories, and voice streams
- `/w/*` — Dynamic wiki reverse-proxy rewrite to `yonda-cms`

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build
```

## Vercel Deployment

Connect this repository to Vercel with standard Next.js build settings:
- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Environment Variables**:
  - `NEXT_PUBLIC_SITE_URL`: `https://yonda.wiki`
  - `NEXT_PUBLIC_CMS_URL`: `https://cms.yonda.wiki`
  - `NEXT_PUBLIC_API_URL`: `https://api.yonda.wiki`
