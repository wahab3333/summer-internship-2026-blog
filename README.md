# Inkwell CMS

A small blog CMS built with React, TypeScript, Vite, Tailwind CSS v4, Jotai, React Router and Tiptap.
Inspired by a Vite + shadcn + Tiptap blog starter, but with working persistence.

## Features
- Name-based login (fake auth) with protected routes
- Create, edit and delete posts with a Tiptap rich-text editor
- Auto-generated unique slugs
- Search by title/author and filter by tag
- Light/dark theme
- Everything is saved in `localStorage` (no backend)

## Run
```bash
npm install
npm run dev
```

## Structure
- `src/store/` Jotai atoms (posts, auth, theme)
- `src/components/` pages and layout
- `src/lib/slug.ts` slug helpers
