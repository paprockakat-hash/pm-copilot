# signalwise (project folder and repository: pm-copilot)

Front-end prototype of the AI Product Discovery Tool. The product brief is `brief.md`; the design system is `design-system.md` (live reference: `design-system.html`). The screen mockups are the Design canvas "PM Copilot": https://claude.ai/code/artifact/2c371c6f-f09d-47f1-adf5-321c170fa621

Stack: Vite + React + TypeScript, react-router, plain CSS. No backend, no accounts, no real AI: every output is mock data in `src/data/`. State is kept in localStorage only (brief non-goal: no persistence beyond the browser).

## How we work

1. **Plan first.** Before writing code for a design or a new feature, propose the approach, folder changes and build order, and wait for approval. Ask about design gaps as short questions.
2. **Design changes come from the Design canvas.** List its files and compare them with what is built before planning.
3. **Keep it boring.** Stick to the stack above, and explain technical choices in plain words.
4. **Build order:** tokens (CSS variables) first, then components on the gallery page, then screens one by one. For each screen, open the preview, compare it with the mockup and list the differences as concrete fixes.
5. **One branch per change.** Push and open a pull request only when asked. The owner merges.
6. **Verify before handing over:** `npm run check` passes, every changed screen is checked at 768px and 375px, and keyboard focus order is checked.
7. **Keep these choices where the mockup differs:** links are always underlined, and a disconnected source stays listed with a Connect button.

## Run and test

- `npm install` once.
- `npm run dev` starts the app at http://localhost:5173 (the component gallery is at `/gallery`).
- `npm run check` runs everything, and must pass before every commit:
  - `npm run check:tokens` fails on any hard-coded colour outside `src/styles/tokens.css`.
  - `npm test` runs the Vitest unit tests (`*.test.ts`).
  - `npm run build` type-checks (`tsc -b`) and builds to `dist/`.
- The app follows the OS light/dark setting until the top bar's switch is used; that choice is remembered. `?theme=dark` or `?theme=light` in the URL overrides both.

## Deploy

Vercel project `appappapp/pm-copilot` deploys every push to `main` to production (https://pm-copilot-pi.vercel.app). `vercel.json` rewrites every path to `index.html` so react-router's routes (`/discovery`, `/leads/:id`, …) load when opened directly; real files such as `/assets/*` are still served first. Keep it when adding routes.

## Rules

1. **Tokens only.** Every colour, spacing, radius, font, shadow and duration comes from a CSS variable in `src/styles/tokens.css`. No hex, rgb or named colours anywhere else (the token check enforces colours). Use semantic tokens (`--color-*`, `--scrim`, `--shadow-*`), never the `--p-*` primitives. If a value is missing, add a semantic token to `tokens.css` with BOTH a light and a `[data-theme="dark"]` value, and note it in this file.
2. **Reuse components.** Build screens from `src/components/`. If a screen needs something new and reusable, add it as a component and add it to the gallery (`src/gallery/Gallery.tsx`) in the same change.
3. **One CSS file per component**, beside it (`Button.tsx` + `Button.css`). Class names start with the component's name (`.button`, `.button--primary`). Screens may have their own `Screen.css` for layout only.
4. **Accessible by default.** Use real `<button>`, `<a>`, `<label>` + `<input>`. Icon-only buttons get `aria-label`. Modals and side panels use the `Modal`/`SidePanel` components (native `<dialog>`: focus trap, Escape and focus return come for free). Keep a visible focus ring (`--color-focus-ring`). Text contrast 4.5:1 (design-system.md lists the verified pairs).
5. **Layout targets:** desktop first, works down to tablet (768px). Below that, nothing may overflow or overlap, but there is no dedicated phone layout (brief non-goal).
6. **Links** (evidence chip, inline text links) are always underlined and darken on hover with the matching `--color-*-hover` token. Never underline-on-hover only.
7. **Copy** comes from the mockups and `src/data/`. Don't invent stats.
8. **Commits:** small, one working step each, clear message, `npm run check` passing.

## Tokens added or changed vs. the design system

These are now part of the design system (v2.1, see the changelog in `design-system.md`); keep `tokens.css`, `design-system.md` and `design-system.html` in sync when tokens change:

- `--color-input-bg` — white inputs in light mode, as in the mockups (the design system used `--color-surface`).
- `--color-selected-bg` — active nav item / selected row tint (was an inline `color-mix`).
- `--gradient-empty` — the empty-state icon gradient.
- `--color-danger-fill` — fill for danger buttons. `--color-danger` is a text colour; white on it is 2.3:1 in dark mode.
- `--color-accent-text` — accent as a text colour (ghost buttons, links, selected tab and nav, current step). Light: indigo-600 like the fill; dark: `#a9b4f7` (the canvas's colour), because indigo-500 text on dark surfaces is 2.6–3.5:1. Use `--color-accent-primary` only for fills and borders.
- Dark `--color-accent-primary-hover` is indigo-600 (was indigo-400: white text on it is 3.6:1).
- `--color-tooltip-bg` / `--color-tooltip-text` — chart tooltip.
- `--top-bar-height` and `--icon-check` (the tick in a task box).
- `--color-logo-accent`, `--color-logo-bg`, `--color-nav-active-*`, `--font-wordmark` — brand, third-party logos and the active nav item.

## Components (`src/components/`)

| Component | Use |
| --- | --- |
| `AppShell` | Sidebar + main content column; every screen renders inside it |
| `Sidebar` | Wordmark and main nav (Leads, Discovery, Connectors) |
| `PageHeader` | H1, subtitle, optional actions and back button |
| `Button` | `variant`: primary, secondary, ghost, danger; `size`: md, sm |
| `IconButton` | Square icon-only button, needs `label` |
| `Card` | Surface card; `CardGrid` lays cards out 3-up. `interactive` + a `CardLink` inside makes the whole card a link with the stronger hover (Leads) |
| `Badge` | Confidence badge: high, medium, low |
| `Chip` | Text button for evidence links ("6 quotes, 2 metrics") |
| `Quote` | Customer quote in serif italic with attribution and optional date |
| `Metric` | A measured number with its source and period |
| `Field` | Label + text input or textarea |
| `Modal` | Centered dialog with title, body and footer actions |
| `SidePanel` | Right-hand drawer dialog (theme details; `size="sm"` for evidence) |
| `Tabs` | Underlined tab list with arrow-key navigation |
| `Menu` | Kebab (⋮) button with a dropdown of actions |
| `EmptyState` | Title, message and action; with `icon` it sits on the page without a box |
| `FileRow` | Expandable spec file row with status badge and optional action |
| `AutoTextArea` | Textarea that grows with its text |
| `Toast` | Message with one action (Undo); stays until used or dismissed |
| `TopBar` | Sticky bar on every screen (inside `AppShell`): company, theme switch and profile; only the switch works |
| `MetricCard` / `MetricChart` | A product metric with its chart: line, funnel, paired dots, histogram, ranked bars, trend lines or hourly columns. Line, trend and hourly charts are read by hover or arrow keys |
| `ThemeCard` | Discovery theme with badge, quote and actions |
| `OpportunityRow` | Ranked opportunity with badge, evidence chip and action |
| `SourceRow` | Connector row with logo, description and connect action |

## Folders

- `src/styles/` — `tokens.css` (design tokens), `base.css` (page basics, type classes `.h1 .h2 .h3 .caption`)
- `src/components/` — reusable UI, each with its CSS
- `src/screens/` — one folder per route: Leads, LeadWorkspace, Discovery, Connections
- `src/gallery/` — component gallery page at `/gallery`
- `src/data/` — mock dataset and its types (`leads/` holds one file per sample lead)
- `src/lib/` — localStorage hook, theme choice

## Specs and Build

Each sample lead's opportunities, spec drafts and summary live in one file in `src/data/leads/`; a lead made from Discovery shows the churn sample. The logic (summary, progress, add/remove/undo, copyable markdown) is pure and tested in `src/lib/spec.ts`. A lead's specs are saved under `lead.<id>.specs`, on top of the specs the lead starts with (`started` in its data file).
