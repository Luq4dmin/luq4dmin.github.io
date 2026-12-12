# luq4dmin.github.io

Personal portfolio of Muhammad Luqman — a single-page Vue 3 site with a terminal/tech
aesthetic, dark and light themes, and scroll-reveal animations.

## Stack

| Piece | Choice |
| --- | --- |
| Framework | Vue 3 (`<script setup>`) |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 (CSS-first config in `src/style.css`) |
| Package manager | Bun |
| Hosting | GitHub Pages via GitHub Actions |

## Getting started

```bash
bun install
bun run dev      # http://localhost:5173
bun run build    # output in dist/
bun run preview  # serve the production build locally
```

## Where things live

```
index.html            Document shell, fonts, meta/OG tags
src/main.js           App bootstrap + global v-reveal directive
src/App.vue           Boot overlay and section composition
src/data.js           All page content (profile, skills, experience, education)
src/composables.js    Theme state, reduced-motion helper, v-reveal, text scramble
src/style.css         Design tokens, dark palette and custom effects
src/components/       NavBar + one component per section
public/               Static files copied as-is (robots.txt)
```

To change wording, dates or skills, edit `src/data.js` — no markup changes needed.

## Theming

Colors are CSS variables on `:root` (light) with overrides under `.dark`. They are exposed
to Tailwind through `@theme inline`, so utilities like `bg-bg-2`, `text-muted` and
`border-line` follow the active theme. The toggle state is persisted in `localStorage`.

## Motion

Animations respect `prefers-reduced-motion: reduce`: the boot overlay, typewriter, text
scramble and marquee are skipped, and reveal targets render immediately. Content is never
dependent on an animation running to become visible.

## Deployment

`.github/workflows/deploy.yml` builds with Bun and publishes `dist/` to GitHub Pages on
every push to `main` (or via manual dispatch). The Vite `base` is `./` so the artifact
works from a project subpath as well as a user root.

## License

Content and images belong to Muhammad Luqman. Code is free to reference.
