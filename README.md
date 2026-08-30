# Albin Johnson â€” Portfolio

A warm-CRT / terminal-phosphor portfolio built with **React 19 + TypeScript + Vite**, with a hand-rolled constellation background, boot loader, scanline overlays, decrypted-text headings, and scroll reveals. Uses the [`motion`](https://motion.dev) library for spring-friendly animation primitives (import as `motion/react`).

## Quick start

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # type-check + production build
npm run preview  # preview the build
```

## Project structure

```
.
index.html # Vite entry, loads Google Fonts + /src/main.tsx
package.json
vite.config.ts
tsconfig.json
tsconfig.node.json
src
main.tsx # React root
App.tsx # Composition: overlays + loader + sections
index.css # Design tokens (OKLCH) + all component styles
data
content.ts # ALL editable copy: bio, projects, timeline, socials
hooks
useReveal.ts # IntersectionObserver â†’ adds .in for scroll reveals
useTypewriter.ts    # Cycles phrases with type/delete effect
usePrefersReducedMotion.ts
components
ConstellationBackground.tsx  # Canvas node-net, cursor-reactive
Overlays.tsx  # Grain + flicker + scanline sweep
Cursor.tsx  # Custom dot + lagging ring
ScrollProgress.tsx  # Top progress bar
Loader.tsx # Fake boot sequence, gates hero animation
DecryptText.tsx # Scramble-to-resolve heading effect
Nav.tsx  # Sticky nav + active section + mobile menu
MagneticButton.tsx  # Cursor-following button
Icons.tsx           # Inline SVG icon set (no dependency)
Footer.tsx
 sections
    Hero.tsx
    About.tsx
    Skills.tsx
    Work.tsx
    Path.tsx
    Contact.tsx
```

> Note on imports: `App.tsx` imports sections from `./sections/*` and components from `./components/*`. Place the section files under `src/sections/` and the rest under `src/components/` and `src/hooks/` as shown above.

## Making it yours

- **All copy lives in `src/data/content.ts`.** Edit projects, timeline, bio rows, socials, and email there. No need to touch the components.
- **Colors are OKLCH tokens** at the top of `src/index.css`. The whole theme keys off `--amber`; change the hue there and the site follows.
- **Motion respects `prefers-reduced-motion`** everywhere: the constellation freezes on one frame, decrypt resolves instantly, reveals show immediately.

## Accessibility notes

- All decorative layers (`constellation`, `grain`, `scanlines`, cursor) are `aria-hidden`.
- Custom cursor and magnetic buttons are disabled on coarse/touch pointers.
- `DecryptText` uses `dangerouslySetInnerHTML` only for its own generated scramble spans; input is static, trusted copy from `content.ts`.