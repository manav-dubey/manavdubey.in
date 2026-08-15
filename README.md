# manavdubey.in

A personal website for thoughts, lessons, experiences, and things worth remembering.

Built with Next.js, TypeScript, Tailwind CSS, and MDX.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Add a new thought

Create a new file inside:

`content/thoughts/`

Example:

```mdx
---
title: "The title"
date: "2026-08-20"
category: "Life"
excerpt: "A short description."
---

Write your thought here.

## A heading

More writing...
```

The post automatically appears on the home page and `/thoughts`.

## Deploy

Push the project to GitHub and import the repository into Vercel.

Vercel automatically detects the Next.js application and deploys it.

## Domain

In Vercel:

Project → Settings → Domains → Add `manavdubey.in`

Vercel will show the exact DNS records required for your registrar.

Do not copy DNS values from random tutorials; use the records shown for your specific Vercel project.

## Customization

Main files to edit:

- `app/page.tsx` — homepage
- `app/about/page.tsx` — about page
- `app/globals.css` — design
- `content/thoughts/*.mdx` — your writing
- `app/layout.tsx` — metadata and global layout
