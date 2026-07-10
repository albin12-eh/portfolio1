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
â”œâ”€â”€ index.html                 # Vite entry, loads Google Fonts + /src/main.tsx
â”œâ”€â”€ package.json
â”œâ”€â”€ vite.config.ts
â”œâ”€â”€ tsconfig.json
â”œâ”€â”€ tsconfig.node.json
â””â”€â”€ src
    â”œâ”€â”€ main.tsx               # React root
    â”œâ”€â”€ App.tsx                # Composition: overlays + loader + sections
    â”œâ”€â”€ index.css              # Design tokens (OKLCH) + all component styles
    â”œâ”€â”€ data
    â”‚   â””â”€â”€ content.ts         # ALL editable copy: bio, projects, timeline, socials
    â”œâ”€â”€ hooks
    â”‚   â”œâ”€â”€ useReveal.ts        # IntersectionObserver â†’ adds .in for scroll reveals
    â”‚   â”œâ”€â”€ useTypewriter.ts    # Cycles phrases with type/delete effect
    â”‚   â””â”€â”€ usePrefersReducedMotion.ts
    â”œâ”€â”€ components
    â”‚   â”œâ”€â”€ ConstellationBackground.tsx  # Canvas node-net, cursor-reactive
    â”‚   â”œâ”€â”€ Overlays.tsx        # Grain + flicker + scanline sweep
    â”‚   â”œâ”€â”€ Cursor.tsx          # Custom dot + lagging ring
    â”‚   â”œâ”€â”€ ScrollProgress.tsx  # Top progress bar
    â”‚   â”œâ”€â”€ Loader.tsx          # Fake boot sequence, gates hero animation
    â”‚   â”œâ”€â”€ DecryptText.tsx     # Scramble-to-resolve heading effect
    â”‚   â”œâ”€â”€ Nav.tsx             # Sticky nav + active section + mobile menu
    â”‚   â”œâ”€â”€ MagneticButton.tsx  # Cursor-following button
    â”‚   â”œâ”€â”€ Icons.tsx           # Inline SVG icon set (no dependency)
    â”‚   â””â”€â”€ Footer.tsx
    â””â”€â”€ sections
        â”œâ”€â”€ Hero.tsx
        â”œâ”€â”€ About.tsx
        â”œâ”€â”€ Skills.tsx
        â”œâ”€â”€ Work.tsx
        â”œâ”€â”€ Path.tsx
        â””â”€â”€ Contact.tsx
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