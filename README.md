# keon-landing-page

Personal landing page of 柯均翰 (Keon Ke): neobrutalism style, bilingual (Traditional Chinese and English), with dark mode.

Built with Astro, TypeScript, Tailwind CSS v4 and shadcn/ui. Every page is static HTML; React only renders shadcn/ui components and icons at build time and is not loaded in the browser.

## Development

Requires [Vite+](https://viteplus.dev) (`vp`).

```bash
vp install
vp run dev        # dev server
vp run build      # type check, then static build to dist/
vp run preview    # preview the build
vp test           # unit tests
vp run lint       # vp run lint:fix also formats the code
vp run typecheck
```

Use `vp run build`, not `vp build`: the latter runs Vite directly instead of Astro.

## Structure

```
src/
├── pages/         # routes: / (zh-TW) and /en/
├── components/
│   ├── views/     # page content, shared by both languages
│   ├── layout/    # root layout (SEO tags, fonts, theme script), navbar, footer
│   ├── blocks/    # page sections
│   └── ui/        # shadcn/ui components
├── assets/
│   ├── i18n/      # all text, both languages (ui.ts)
│   └── data/      # experience, projects and skills
└── lib/           # browser scripts and utilities
```

## Editing content

- Text: edit the key in both languages in `src/assets/i18n/ui.ts`. Tests fail when a key is missing in one of them.
- Dates, links, images and tags: edit the files in `src/assets/data/`.
