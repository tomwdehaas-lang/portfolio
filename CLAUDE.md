# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A personal blog/portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4 (configured via `@tailwindcss/postcss`)
- **Language**: TypeScript

### Directory Structure

```
src/
  app/                 # App Router pages and layouts
    layout.tsx         # Root layout with Navigation
    page.tsx           # Homepage with intro and recent posts
    about/page.tsx     # About page with bio and skills
    blog/page.tsx      # Blog listing page
    projects/page.tsx  # Projects showcase
  components/
    Navigation.tsx     # Site-wide navigation header
public/                # Static assets
```

### App Router Conventions

- `page.tsx` - Route component (URL endpoint)
- `layout.tsx` - Shared layout wrapping child routes
- `loading.tsx` - Loading UI
- `error.tsx` - Error boundary
- `not-found.tsx` - 404 page

### Adding New Pages

Create a folder in `src/app/` with a `page.tsx`:
```
src/app/contact/page.tsx   → /contact
src/app/blog/[slug]/page.tsx → /blog/:slug (dynamic route)
```

### Component Import Alias

Use `@/` to import from `src/`:
```tsx
import Navigation from "@/components/Navigation";
```
