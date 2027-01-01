# Design System: AI Product Discovery Tool (v2.1)

Greenfield system for the MVP, rebuilt from `brief.md` and `mvp-flow-diagram.svg`. Palette and mood are inspired by Shopify Polaris's "aurora night sky" illustration (deep indigo ink, teal/mint aurora accent, calm periwinkle) but reinterpreted for a data-dense PM tool: **data first, clear and calm** — the color does the job of orienting and reassuring, not decorating. Visual tokens are also defined as CSS variables in `design-system.html`, which now includes a light/dark toggle — use that file as the live reference when styling screens. The React app in `pm-copilot/` implements these tokens in `pm-copilot/src/styles/tokens.css`; v2.1 folds in the changes found while building it (see the changelog at the end).

A note on rule 6 up front: this session (Cowork) has no "Design System artifact" type to save to or mark as default — that's a claude.ai Design System artifact, a different product surface not available here. This document is the de facto default reference for the project instead: every screen should be built against the tokens and components below. If a true Design System artifact is needed, it would need to be created from a regular claude.ai chat.

---

## Design tokens

Tokens are named the way code will consume them: `category.role.variant` in this doc, `--category-role-variant` as the CSS custom property. Every semantic token has a light and dark value; primitives never change, semantics do.

### Color — primitives

Primitives are the raw palette. Nothing in the UI should reference a primitive directly — always go through a semantic token.

| Primitive | Value | Note |
| --- | --- | --- |
| `indigo.50` | `#eef0fb` | |
| `indigo.100` | `#dde1f7` | |
| `indigo.200` | `#b9c0ef` | |
| `indigo.300` | `#94a0e6` | |
| `indigo.accentDark` | `#a9b4f7` | Dark-mode accent text (links, ghost buttons, selected tab) |
| `indigo.400` | `#6f7fde` | |
| `indigo.500` | `#4f5fd1` | Dark-mode accent/button fill — fill only, never text on dark surfaces (2.6–3.5:1) |
| `indigo.600` | `#4147b3` | Light-mode accent fill and accent text; dark-mode button hover |
| `indigo.700` | `#343a8f` | Light-mode button hover |
| `indigo.800` | `#272c6b` | |
| `indigo.900` | `#1a1e47` | Dark-mode surface |
| `indigo.950` | `#110e2e` | Dark-mode page background ("ink") |
| `teal.50` | `#e6f7f4` | |
| `teal.100` | `#c3ece4` | |
| `teal.200` | `#8fdbcc` | |
| `teal.300` | `#5cc9b3` | Aurora accent — decorative fills, dark-mode accent text |
| `teal.400` | `#3fb49c` | |
| `teal.600` | `#2b9684` | **Decorative / large-text / icon fills only** — fails 4.5:1 for body text, see Accessibility |
| `teal.700` | `#1f786a` | Light-mode accent-secondary text (passes AA) |
| `teal.900` | `#163f38` | Dark-mode confidence-high chip background |
| `lavender.300` | `#b3b0e8` | Illustration/gradient accent only — never text, never a UI surface |
| `amber.50` | `#fdf3e0` | |
| `amber.300` | `#f3c969` | Dark-mode confidence-medium text |
| `amber.800` | `#7a4e05` | Light-mode confidence-medium text |
| `amber.900` | `#3d2e0a` | Dark-mode confidence-medium chip background |
| `danger.50` | `#fdeceb` | |
| `danger.500` | `#d33d2c` | Icon fill; dark-mode danger button fill |
| `danger.700` | `#b3261b` | Light-mode danger text and danger button fill |
| `danger.300dark` | `#ff8a7a` | Dark-mode danger text — text only, never a fill under white text (2.3:1) |
| `neutral.0` | `#ffffff` | Light-mode input background |
| `neutral.50` | `#f7f7fb` | Light-mode page background (cool, lavender-tinted) |
| `neutral.100` | `#eeeef5` | Light-mode surface/card background |
| `neutral.300` | `#c9c9dc` | Decorative dividers (light) |
| `neutral.400` | `#a9a8c2` | |
| `neutral.500` | `#8784a3` | Dual-use: interactive border (light), disabled/placeholder text (both modes) |
| `neutral.600` | `#5f5d79` | Secondary/caption text (light) |
| `neutral.900` | `#1c1b29` | Primary text (light) |
| `indigo.border.dark` | `#332f5e` | Decorative dividers (dark) |
| `indigo.borderInteractive.dark` | `#6f67ae` | Interactive border (dark) |

### Color — semantic

Semantic tokens are what components reference. Name stays fixed across modes; value swaps.

| Semantic token | CSS variable | Light | Dark |
| --- | --- | --- | --- |
| `color.bg` | `--color-bg` | `neutral.50` `#f7f7fb` | `indigo.950` `#110e2e` |
| `color.surface` | `--color-surface` | `neutral.100` `#eeeef5` | `indigo.900` `#1a1e47` |
| `color.border.default` | `--color-border-default` | `neutral.300` `#c9c9dc` | `indigo.border.dark` `#332f5e` |
| `color.border.interactive` | `--color-border-interactive` | `neutral.500` `#8784a3` | `indigo.borderInteractive.dark` `#6f67ae` |
| `color.text.primary` | `--color-text-primary` | `neutral.900` `#1c1b29` | `neutral.50` `#f7f7fb` |
| `color.text.secondary` | `--color-text-secondary` | `neutral.600` `#5f5d79` | `neutral.300` `#c9c9dc` |
| `color.text.disabled` | `--color-text-disabled` | `neutral.500` `#8784a3` | `neutral.500` `#8784a3` |
| `color.text.onAccent` | `--color-text-on-accent` | `#ffffff` | `#ffffff` |
| `color.accent.primary` | `--color-accent-primary` | `indigo.600` `#4147b3` | `indigo.500` `#4f5fd1` |
| `color.accent.primaryHover` | `--color-accent-primary-hover` | `indigo.700` `#343a8f` | `indigo.600` `#4147b3` |
| `color.accent.text` | `--color-accent-text` | `indigo.600` `#4147b3` | `indigo.accentDark` `#a9b4f7` |
| `color.accent.secondary` | `--color-accent-secondary` | `teal.700` `#1f786a` | `teal.300` `#5cc9b3` |
| `color.danger` | `--color-danger` | `danger.700` `#b3261b` | `danger.300dark` `#ff8a7a` |
| `color.danger.bg` | `--color-danger-bg` | `danger.50` `#fdeceb` | `#2e1512` |
| `color.danger.fill` | `--color-danger-fill` | `danger.700` `#b3261b` | `danger.500` `#d33d2c` |
| `color.input.bg` | `--color-input-bg` | `neutral.0` `#ffffff` | `indigo.950` `#110e2e` |
| `color.selected.bg` | `--color-selected-bg` | `color.accent.primary` 12% over `color.surface` (≈`#d9daed`) | same mix (≈`#202658`) |
| `color.confidence.high.text` | `--color-confidence-high-text` | `teal.700` `#1f786a` | `teal.300` `#5cc9b3` |
| `color.confidence.high.bg` | `--color-confidence-high-bg` | `teal.50` `#e6f7f4` | `teal.900` `#163f38` |
| `color.confidence.medium.text` | `--color-confidence-medium-text` | `amber.800` `#7a4e05` | `amber.300` `#f3c969` |
| `color.confidence.medium.bg` | `--color-confidence-medium-bg` | `amber.50` `#fdf3e0` | `amber.900` `#3d2e0a` |
| `color.confidence.low.text` | `--color-confidence-low-text` | `neutral.600` `#5f5d79` | `neutral.300` `#c9c9dc` |
| `color.confidence.low.bg` | `--color-confidence-low-bg` | `neutral.100` `#eeeef5` | `indigo.900` `#1a1e47` |
| `color.focusRing` | `--color-focus-ring` | `indigo.600` `#4147b3` | `teal.300` `#5cc9b3` |

**Links.** Text links and link-styled controls (evidence chip, inline links) are **always underlined**, so they never rely on colour alone (WCAG 1.4.1). On hover they darken and keep the underline. Navigation items, buttons and whole-card links are not covered. Hover colours, light / dark: `color.accent.secondary.hover` `teal.900` / `teal.400` · `color.text.secondary.hover` `neutral.900` / `neutral.400` · `color.accent.text.hover` `indigo.800` / mix of `indigo.300` and `indigo.400`. All stay at 4.5:1 or better on `bg` and `surface`.

**Charts.** Series and the highlighted bar use `color.accent.text`; other bars `color.border.interactive`; gridlines `color.border.default`. Tooltips use `color.tooltip.bg` / `color.tooltip.text` (`neutral.900` / `neutral.0` light, `neutral.50` / `neutral.900` dark). Every chart has a text description, and values shown on hover are also reachable by keyboard.

**Brand.** The product is **signalwise**. Wordmark: Outfit 600, 22px, -0.03em (`--font-wordmark`), with the three-quarter-circle mark (`color.logo.accent` `#3dbfa8`, `color.accent.primary`, `color.text.primary`). Active nav item: `color.nav.active.bg` / `.text` (light: 12% accent with accent text; dark: 35% accent with primary text). Third-party logos sit on `color.logo.bg` (white in dark mode).

**Fill vs. text.** `color.accent.primary` and `color.danger.fill` are fills (buttons, toggles, borders, progress); text on them is `color.text.onAccent`. When the accent or danger colour is itself the text — ghost buttons, links, selected tab/nav item, current step, error messages — use `color.accent.text` or `color.danger`. In light mode each pair is the same colour; in dark mode they split, because a colour that carries white text well is too dark to read as text on the dark surfaces.

**Gradient.** `gradient.empty` (`--gradient-empty`): `linear-gradient(135deg, indigo.600, teal.700)` — the empty-state icon. Decorative only.

Confidence color is always paired with a text label — never the only signal (see Accessibility below).

### Typography

| Token | Spec | Use |
| --- | --- | --- |
| `font.sans` | system UI / Arial | All interface text |
| `font.serif` | Georgia / Times | Customer quotes only — the one "editorial" moment, marking voice-of-customer text as distinct from the PM's own interface |
| `type.h1` | 28px / 600 | Screen titles |
| `type.h2` | 20px / 600 | Section headers |
| `type.h3` | 16px / 600 | Card / row titles |
| `type.body` | 14px / 400, line-height 1.6 | Default text |
| `type.caption` | 12px / 400 | Metadata, attributions, hints |
| `type.quote` | 15px italic serif, line-height 1.5 | Pulled customer quotes |

### Spacing

4px-based scale: `space.1` 4 · `space.2` 8 · `space.3` 12 · `space.4` 16 · `space.6` 24 · `space.8` 32 · `space.12` 48 · `space.16` 64. Component padding defaults to `space.4` (16px); card gaps default to `space.6` (24px).

### Radius & elevation

| Token | Value | Use |
| --- | --- | --- |
| `radius.sm` | 4px | Tags, inputs, badges |
| `radius.md` | 8px | Buttons, cards |
| `radius.lg` | 12px | Panels, modals |
| `shadow.sm` (light) | `0 1px 2px rgba(17,14,46,.08)` | Card hover |
| `shadow.md` (light) | `0 4px 16px rgba(17,14,46,.14)` | Evidence panel, modals |
| `shadow.sm` (dark) | `0 1px 2px rgba(0,0,0,.4)` | Card hover |
| `shadow.md` (dark) | `0 4px 20px rgba(0,0,0,.55)` | Evidence panel, modals — dark surfaces need heavier, higher-contrast shadows since ambient black doesn't read against near-black backgrounds the way it does on light ones |

### Motion

`duration.fast` 120ms (hover), `duration.base` 200ms (panel open/close), easing `ease-out`. No motion is load-bearing — everything must be legible at 0ms for reduced-motion users.

---

## Components

Every interactive component defines hover, focus, disabled, and (where applicable) error states. Focus is always the 2px `color.focusRing` ring, 2px offset — never color alone, since it must stay visible against both light and dark surfaces.

### Button

**Variants:** primary (filled `color.accent.primary` — main action per screen, e.g. "Analyze," "Generate ranked opportunities") · secondary (outline, `color.border.interactive` + `color.text.primary` — "Use sample dataset") · ghost (text only, `color.accent.text` — "Cancel," "Skip") · danger (filled `color.danger.fill` + `color.text.onAccent` — destructive confirms)
**Sizes:** md (40px height, default) · sm (32px, inline actions like merge/rename/reject)
**States:**
- default — token fill/text per variant
- hover — fill shifts to `color.accent.primaryHover` (primary) or `color.surface` tint (secondary/ghost)
- focus — 2px `color.focusRing` ring, 2px offset, visible on top of hover
- active — fill darkens further, no shadow
- disabled — 40% opacity, `cursor: not-allowed`, no hover/focus response
- loading — label replaced by spinner, button stays same width, disabled to further input
**Accessibility:** native `<button>`; Enter/Space activates; disabled buttons are `aria-disabled` and removed from the tab order only if truly inert.

### Input

**Content:** label (always visible, never placeholder-only), input field, optional helper text, optional error text.
**States:**
- default — `color.border.interactive` border, `color.input.bg` background (white in light mode, so fields stand out on surface-coloured modals and cards)
- hover — border shifts to `color.text.secondary`
- focus — 2px `color.focusRing` ring, 2px offset, border becomes `color.accent.primary`
- disabled — `color.text.disabled` text, `color.border.default` border, `color.bg` fill, not focusable
- error — border and helper text become `color.danger`, helper text replaced by error message
**Accessibility:** `<label for>` bound to the input; error text is linked via `aria-describedby` and the input carries `aria-invalid="true"` while in error.

### Select

Same visual states as Input (default/hover/focus/disabled/error), plus an open state (menu panel, `color.surface` background, `shadow.md`, `radius.md`) and highlighted-option state (`color.selected.bg`).
**Accessibility:** native `<select>` where feasible; if a custom listbox is used, it follows the ARIA combobox pattern with roving focus and `aria-activedescendant`.

### Checkbox / Toggle

**Checkbox states:** unchecked (outline, `color.border.interactive`) · checked (`color.accent.primary` fill, white check) · hover (border darkens) · focus (2px ring) · disabled (40% opacity) · error (border `color.danger`, used for required-field validation only).
**Toggle states:** off (`color.border.default` track) · on (`color.accent.primary` track) · hover (track darkens) · focus (2px ring around whole control) · disabled (40% opacity).
**Accessibility:** checkbox is a native `<input type="checkbox">` with a clickable `<label>`; toggle uses `role="switch"` with `aria-checked` if not a native checkbox styled as a switch.

### Card

**Content:** generic container — header, body, optional footer actions. Used as the base for Theme card and other product-specific cards below.
**States:** default (`color.surface` bg, `color.border.default` border, `radius.md`) · hover (`shadow.sm`, only on clickable cards) · selected (2px `color.accent.primary` border).
**Accessibility:** if clickable, the whole card is a single `<button>` or link, not a `div` with an onClick; non-clickable cards are a `<section>` with an `aria-labelledby` heading.

### List item

**Content:** leading icon or checkbox (optional), title, secondary text, trailing action or metadata.
**States:** default · hover (`color.surface` bg on `color.bg` lists) · focus (2px ring, for keyboard-navigable lists) · selected (`color.selected.bg`) · disabled (`color.text.disabled`).
**Accessibility:** rendered as `<li>` inside `<ul>/<ol>`; if interactive, each item is or contains a focusable control, never a bare clickable `<li>`.

### Nav bar

**Content:** product wordmark/mark, Stepper nav (center or left-aligned), minimal right-side utility actions (none planned for v1 — no accounts).
**States:** default (`color.bg` bg, `color.border.default` bottom border) · condensed (on scroll, same tokens, reduced vertical padding).
**Accessibility:** `<nav aria-label="Primary">`; current step communicated via the Stepper's own `aria-current`, not via the nav bar itself.

### Modal

**Content:** title, body, primary/secondary actions in a footer.
**States:** closed · open (`color.surface` bg, `radius.lg`, `shadow.md`, scrim `rgba(17,14,46,.5)` light / `rgba(0,0,0,.65)` dark) · loading (spinner replaces body).
**Accessibility:** `role="dialog" aria-modal="true"`, labelled by its title; focus traps inside while open; `Esc` closes and returns focus to the triggering element.

### Empty state

**Content:** icon or small illustration (`gradient.empty`, teal/indigo aurora motif, decorative only), one-line message, optional single action.
**States:** default only — empty states are not interactive beyond their one action.
**Accessibility:** message is real text (not baked into an image) so it's available to screen readers; icon is `aria-hidden` if purely decorative.

### Toast

**Content:** icon (success/error/info), message, optional single inline action ("Undo"), auto-dismiss after ~5s.
**States:** entering · visible · exiting · (variant) success (`color.confidence.high` tokens) / error (`color.danger` tokens) / info (`color.accent.secondary` tokens).
**Accessibility:** container is `aria-live="polite"` (`assertive` for error toasts) so it's announced without stealing focus; does not auto-dismiss if it contains an action the user hasn't yet had a chance to use — dismiss timer pauses on hover/focus.

---

## Product-specific components

### Upload dropzone

**States:** empty ("drag files or click to browse") · hover/dragover (`color.accent.primary` border + `color.accent.primary` at 8% bg) · focus (2px ring, since the dropzone itself is keyboard-activatable) · filled (file name, size, remove icon per file) · uploading (progress bar, `color.accent.primary` fill) · disabled (40% opacity) · error (`color.danger` border + inline message, e.g. "Only .txt, .docx, .csv supported")
**Accessibility:** wraps a native file input with an associated label; error text is `aria-live="polite"` so it's announced without moving focus.

### Stepper nav

**Steps (fixed):** Synthesis → Opportunities → Spec
**States per step:** upcoming (`color.text.secondary`, not clickable — readable text, so not `text.disabled`) · current (`color.accent.text`, bold, underlined) · complete (checkmark, clickable to revisit) · focus (2px ring on the clickable complete steps)
**Accessibility:** `<nav>` with `aria-current="step"` on the active item.

### Theme card

*Evidence synthesis screen.* Built on the base Card. **Content:** title, customer-count badge, metric chip, 1–2 quote blocks, action row (merge / rename / reject).
**States:** default · hover (`shadow.sm`) · selected (checkbox shown, for merging with another theme) · editing (title becomes an inline Input on rename, inheriting Input's focus/error states).
**Accessibility:** card is a labelled region (`aria-labelledby` the title); action buttons carry explicit labels, e.g. "Reject theme: pricing confusion" — never a bare icon.

### Quote block

Serif italic text, `color.border.default` left border accent, caption-style attribution below. Used inside theme cards and the evidence panel.

### Confidence badge

**Variants:** High (`color.confidence.high.*`) · Medium (`color.confidence.medium.*`) · Low (`color.confidence.low.*`) — pill shape, label plus optional source count ("High · 8 sources").
**Accessibility:** label text is always present alongside color; never color-only. See Accessibility section for verified contrast.

### Opportunity row

*Ranked opportunities screen.* **Content:** rank number, title, one-line reasoning, confidence badge, evidence chip, "Build spec" button.
**States:** default · hover (`color.surface` bg) · expanded (reveals full reasoning + themes) · selected · focus (2px ring, row is keyboard-navigable).

### Evidence chip + evidence panel

**Evidence chip:** small inline button, `color.accent.secondary` text, always underlined, darkens to `color.accent.secondary.hover` on hover, format "3 sources." The differentiator — appears next to every synthesized claim, every opportunity, every spec requirement.
**Evidence panel:** right-side slide-over listing quotes/metrics behind the clicked claim, with a close control.
**States:** closed · open · loading · focus (2px ring on the chip)
**Accessibility:** chip is a `<button>`; panel is `role="dialog" aria-modal="true"`, focus trapped inside while open, `Esc` closes and returns focus to the chip that opened it.

### Task checklist item

*Spec + agent tasks screen.* Built on Checkbox + List item. **Content:** checkbox (PM's own tracking, not agent completion), task title, short description, evidence chip linking to the requirement's source.
**States:** default · evidence expanded · checked (inherits Checkbox's checked state).

### Tag

Small neutral pill (`color.surface` bg, `color.text.secondary` text) for theme categorization (e.g. "pricing," "onboarding"). Not interactive.

---

## Accessibility & contrast

All body-text pairs below were calculated against WCAG 2.1's relative-luminance formula and verified at ≥4.5:1; non-text/large-text pairs (borders, focus rings, large headings) verified at ≥3:1.

| Pair | Light ratio | Dark ratio |
| --- | --- | --- |
| `text.primary` on `bg` | 15.9:1 | 17.5:1 |
| `text.primary` on `surface` | 14.7:1 | 14.9:1 |
| `text.secondary` on `bg` / `surface` | 5.9:1 / 5.5:1 | 11.4:1 |
| `accent.primary` fill vs. white text | 7.6:1 | 5.4:1 |
| `accent.primaryHover` fill vs. white text | 9.8:1 | 7.6:1 |
| `accent.text` on bg / surface / selected.bg | 7.1 / 6.6 / 5.5:1 | 7.5 / 6.4 / 5.7:1 |
| `danger.fill` vs. white text | 6.5:1 | 4.7:1 |
| `text.primary` on `input.bg` | 17.0:1 | 17.5:1 |
| `accent.secondary` (`teal.700`/`teal.300`) on bg/white/surface | 4.8–5.3:1 | 7.9–9.3:1 |
| `confidence.high` text on its chip bg | 4.8:1 | 5.8:1 |
| `confidence.medium` text on its chip bg | 6.5:1 | 8.4:1 |
| `confidence.low` text on its chip bg | 5.5:1 | — |
| `danger` text on bg/danger-bg | 5.7–6.5:1 | 8.1:1 |
| `border.interactive` (inputs, checkboxes) vs. bg / input.bg | 3.35–3.58:1 | 3.2–3.75:1 |
| `focus ring` vs. bg | 7.1:1 | — (teal.300 on dark bg: 9.3:1) |

Two deliberate, documented exceptions:
- `teal.600` (`#2b9684`) fails 4.5:1 for body text (3.3–3.6:1) and is restricted to decorative fills, icons, and large text (≥24px or ≥18.66px bold) only — never small labels or body copy. `teal.700` is the text-safe version.
- `color.text.disabled` (`neutral.500`) sits at 3.35–3.58:1, below the 4.5:1 body-text threshold. This is the standard WCAG exemption for disabled/inactive content (1.4.1) — it's intentionally muted to read as "not currently available," never used for active, readable text. Upcoming steps in a stepper are readable labels, not disabled controls, so they use `color.text.secondary`.
- `color.border.default` (plain card/section dividers) is decorative and sits below 3:1 by design — it's not conveying a required boundary. Anywhere a border communicates an interactive element's edge (inputs, checkboxes, focus-ring-adjacent outlines), `color.border.interactive` is used instead, which clears 3:1 in both modes.

---

## Open items

- Confidence display (label vs. score vs. source count) was still open in `brief.md` — this system assumes label + source count; revisit once the sample dataset is fixed.
- Dark mode is fully tokenized and has now been checked on all four built screens (v2.1 fixed the issues found). Flag any new dark-mode-specific issues as they come up in new layouts.
- Rule 6 ("save as a Design System artifact, mark as default") isn't achievable from this Cowork session — there's no Design System artifact type here. A claude.ai Design System artifact was created separately and was reconciled against this file and the shipped code on 2026-12-22 (see Changelog) — treat this markdown plus `design-system.html` as the source of truth, and update the artifact to match, not the other way around: https://claude.ai/artifact/FY4yoJB376sQLphUbRw647

---

## Changelog

### Top bar — 2027-01-01

- **New `TopBar`**, sticky above every screen (`--top-bar-height` 56px), with a light/dark switch. The theme follows the operating system until the switch is used.
- **Dark `color.accent.text` → `#a9b4f7`**, from the Design canvas.
- **Task checkboxes** are drawn from tokens (`--color-input-bg`, `--color-border-interactive`, `--icon-check`).

### Documentation — 2026-12-22

A claude.ai Design System artifact for this project (built separately, from before this file existed in the repo) had drifted from both this document and `pm-copilot/`: it still used the old `color.aurora.teal`/`color.aurora.lavender` primitives, a fixed 3-step stepper, didn't reflect any of the v2.1 fixes below, and had grown its own Icon Button variants that don't exist in code. Reconciled the artifact against this document and the shipped code rather than the reverse, so it now has one folder per real component (`AppShell`, `Button`, `Badge`, `Card`, `Dialog`, `EmptyState`, `Field`, `Menu`, `OpportunityRow`, `PageHeader`, `Quote`, `SourceRow`, `Stat`, `Tabs`, `ThemeCard`, `WorkflowSteps`), the same token names as `tokens.css`, and documents two known gaps rather than inventing fixes for them: the real IconButton has no danger or disabled variant yet, and `color.selected.bg` is a flat value standing in for a live `color-mix()` the artifact's token schema can't express. Also moved this file and `design-system.html` into the `pm-copilot/` repo itself (they previously lived one folder up, untracked) so the design docs are version-controlled alongside the code they describe. Artifact: https://claude.ai/artifact/FY4yoJB376sQLphUbRw647

### v2.1 — 2026-11-20

Changes found while building the four screens in `pm-copilot/` and checking them at 1280/768/375px in light and dark mode. Every contrast number above was recalculated.

- **New `color.accent.text`.** v2 used `indigo.500` for both fills and accent text in dark mode. White on it is fine (5.4:1), but as text on dark surfaces it was 2.6–3.5:1. Text uses of the accent (ghost buttons, links, selected tab and nav item, current step) now use `color.accent.text` (`indigo.300` in dark mode).
- **New `color.danger.fill`.** The danger button was filled with `color.danger`, which in dark mode is the text colour `#ff8a7a`; white on it was 2.3:1. Fills now use `danger.700` (light) / `danger.500` (dark).
- **Dark `color.accent.primaryHover` → `indigo.600`.** `indigo.400` gave 3.6:1 with white text.
- **Stepper upcoming steps → `color.text.secondary`.** `color.text.disabled` was 3.4:1 on the page background and these are readable labels.
- **New `color.input.bg`.** White fields in light mode, as in the screen mockups (v2 said `color.surface`).
- **New `color.selected.bg` and `gradient.empty`.** Named the selected-row tint and empty-state gradient that were previously written inline.

