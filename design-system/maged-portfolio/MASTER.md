# Master Design System — Maged Ahmed Abdelrahman Portfolio (RDR2 Diegetic Edition)

Generated following `nextlevelbuilder/ui-ux-pro-max-skill` Priority 1→10 workflow.

## 1. Product & Aesthetic Direction
- **Product:** Game Programmer Portfolio (Unreal Engine 5, C++ & Blueprints, Slate/UMG, Live Integration).
- **Theme:** Authentic *Red Dead Redemption 2* diegetic interface — asymmetric Pause Menu title screen, aged Field Journal biography, two-pane Wheeler-Rawson-style Projects Catalogue browser, pinned Work In Progress field plate, double-page Camp Ledger for Skills & Experience, and stark matte Contact sheet.
- **Asset Integrity:** Zero copyrighted Rockstar Games artwork or raster assets used. All textures (paper grain, torn dividers, crimson brush strokes, ink horizon, revolver & western iconography) are procedural CSS / inline SVG.
- **Audio Policy:** Completely silent (all Web Audio API SFX and toggles removed).

## 2. Color Tokens (Semantic CSS Variables)
| Token | Value | Role / Contrast |
|---|---|---|
| `--ink` | `#080706` | Primary dark menu ground |
| `--ink-panel` | `#120f0d` | Secondary dark surface / dossier backing |
| `--ink-elevated` | `#1b1613` | Interactive hover surface |
| `--bone` | `#efe7d6` | Primary text on dark (`>15:1` contrast) |
| `--bone-dim` | `#bfb29a` | Secondary text on dark (`>8.5:1` contrast) |
| `--bone-muted` | `#918470` | Tertiary metadata / keycap labels (`>4.8:1` contrast) |
| `--crimson` | `#a61914` | Primary selection brush bar & RDR2 logo accent |
| `--crimson-bright` | `#c8221b` | Hover / focus border / stamped alert |
| `--ochre` | `#c59a4a` | Brass highlights, stat ring accents, subtle borders |
| `--parchment` | `#e3d5ba` | Physical journal / ledger page ground |
| `--parchment-deep` | `#d2c09d` | Ledger crease / stained paper edge |
| `--sepia-ink` | `#1c1612` | Primary text on parchment (`>11.5:1` contrast) |
| `--sepia-muted` | `#524436` | Secondary labels on parchment (`>6.5:1` contrast) |

## 3. Typography Scale
- **Display / Title (`--font-display`):** `'Chinese Rocks Rg', 'Redemption', Impact, sans-serif` — distressed frontier woodblock headlines mirroring the RDR2 title logo.
- **UI / HUD Labels (`--font-ui`):** `'Zilla Slab', Georgia, serif` — sturdy geometric slab serif matching *Hapna Slab Serif* used across RDR2's menus, prompts, and tables.
- **Printed Body (`--font-body`):** `'Crimson Pro', Georgia, serif` — high-legibility 19th-century book serif for biography, journal notes, and project breakdowns (base `17px–18px`, line-height `1.6`).

## 4. Layout & Diegetic Component Architecture
1. **Top Pause Strip:** Fixed minimal hairline strip with brand emblem, sliding crimson brush underline, direct section links (`Home`, `Biography`, `Projects`, `Skills`, `Contact`, `CV`), and mobile full-screen RDR2 drawer (`44×44px` tap target).
2. **Hero (Asymmetric Split):** Left rail = authentic vertical RDR2 Pause Menu with sliding crimson brush-stroke selector + revolver pointer + keyboard hints (`↑`/`↓`, `Enter`, `Esc`). Right stage = custom ink horizon SVG + distressed stacked title + RDR2 circular Stat Cores + primary action.
3. **Biography (Journal Spread):** Physical torn-edge parchment sheet on dark ink backing; left side = tilted 1899 tintype portrait with photo-mount corners; right side = crimson wax-style stamp + readable bio (UE5 C++, live games, AI workflows / Tripo / UE 5.9 AI / agentic dev).
4. **Projects (Two-Pane Catalogue Browser):** Filter tabs (`All`, `Zovarix · LIVE`, `Jams & Sim`) → desktop left index list with sliding brush bar + rotating revolver cylinder marker; right live preview plate with etched screenshot frame, segmented RDR2 weapon-style attribute tick bars, specs row, and `Inspect Entry` button linking to `project-*.html`. Responsive vertical stack on mobile (`<920px`).
5. **Work In Progress (Pinned Field Plate):** Single framed photo window titled `Work In Progress` showing **Project Road Rush Remake** with tilted crimson `IN PROGRESS` rubber stamp and lightbox zoom (no separate details page).
6. **Skills & Service Record (Double-Page Ledger):** Two-page parchment book spread with central binding crease; left page = 4 skill categories with custom vector western icons & dotted leaders; right page = double-ruled accounting ledger for Zovarix & Runproff LLC.
7. **Contact (Stark Ink Contact Sheet):** Cleanly named `Contact` with rectangular hairline action strips (Email, Phone, LinkedIn).

## 5. Motion Tokens & Presets (GPU-Only + Reduced Motion)
- `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` — tactile deceleration, zero cartoonish bounce.
- **Title Entrance:** `clip-path` ink wipe (`650ms`) + center-out rule draw (`550ms`).
- **Frontier Dust Canvas:** subtle slow upward-drifting warm motes in the hero.
- **Sliding Crimson Brush Bar:** `transform: translateY()` / `translateX()` (`220ms`) following hover/focus/active item.
- **Revolver Cylinder Index:** rotates `+60deg` (1 chamber) on tab/project switches (`420ms`).
- **Plate Crossfade & Tick-Bar Fill:** `opacity` + `translateX(8px→0)` (`280ms`) + segmented bar scaleX fill (`360ms`).
- **Scroll Ink Reveals:** `IntersectionObserver` fading/lifting ledger plates (`500ms`).
- **Link Ink Curtain:** brief dark ink fade (`160ms`) on internal page transitions.
- **Reduced Motion:** all animations and canvas dust disable cleanly under `prefers-reduced-motion: reduce`.

## 6. Anti-Patterns Eliminated
- Zero rounded SaaS pill buttons (`border-radius: 0` across all frames/controls, circular only for RDR2 Stat Cores and cylinder emblem).
- Zero glassmorphic glowing cyan/purple gradients or fake neon borders.
- Zero emoji icons (100% consistent inline vector SVG icons with `aria-hidden` when decorative).
- Zero horizontal overflow at `375px` mobile viewport.
- Zero stray markdown backticks in HTML.
- Zero audio/SFX code or sound toggle controls.
