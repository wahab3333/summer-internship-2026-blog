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

## Screenshots

| Login | Posts |
| --- | --- |
| ![Login](docs/screenshots/01-login.png) | ![Posts](docs/screenshots/02-posts.png) |

| Editor | Post page |
| --- | --- |
| ![Editor](docs/screenshots/03-editor.png) | ![Post](docs/screenshots/04-post.png) |

![Dark mode](docs/screenshots/05-dark.png)

## Run
```bash
npm install
npm run dev
```

## Structure
- `src/store/` Jotai atoms (posts, auth, theme)
- `src/components/` pages and layout
- `src/lib/slug.ts` slug helpers
