# yonda-static

> Nextra 4 Static Documentation & Web Portal for [yonda.wiki](https://yonda.wiki) & [yonda.fm](https://yonda.fm).

<p align="center">
  <a href="https://drksci.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://drksci.com/badge/by-drksci-dark.svg"><img src="https://drksci.com/badge/by-drksci.svg" alt="by drksci" height="20"></picture></a>
</p>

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

## Support

Yonda tells drivers the stories of the road they are on. The goal is the first full drive with stories read aloud along the way, and every story read by a neural voice costs a little. Shout a beer and it becomes a story about somewhere.

<p><a href="https://ko-fi.com/Z6F22BJVPR"><picture><source media="(prefers-color-scheme: dark)" srcset="https://drksci.com/badge/shout-a-beer-dark.svg"><img src="https://drksci.com/badge/shout-a-beer.svg" alt="Shout a beer on Ko-fi" height="20"></picture></a></p>
