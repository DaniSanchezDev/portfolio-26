# Design: Espacio latente

One still line of bitmap type in front of drifting fields of data points. Depth is rank: what matters is nearer, brighter and wider-tracked; everything else sits further back. No cards, no dividers; only working controls get a 1px outline.

## Tokens (`src/index.css`)

| Token | Dark (default) | Light (the printout) | Use |
|---|---|---|---|
| `--ground` | `#000000` | `#e6e2d6` | Page ground |
| `--raised` | `#111111` | `#dbd6c8` | Rare raised surfaces |
| `--faint` | `#4a4a4a` | `#a8a295` | Control outlines, unlit meter cells, far dust (never text) |
| `--muted` | `#8c8c8c` | `#56524a` | Secondary text, labels, near dust |
| `--ink` | `#e6e2d6` | `#0b0b0a` | Prose and headings |
| `--signal` | `#ffb000` | `#8a5300` | Caret, focus, active state, primary action, lit meter cells |
| `--alert` | `#ff6b5e` | `#a3261c` | Errors |

Signal is scarce: one primary action per view, the caret, and the active item.

## Type

One face: Departure Mono (self-hosted via `@fontsource/departure-mono`, required by the CSP). Lowercase for headings, nav and controls; sentence case for prose.

- Display `5.5rem` (4.125rem tablet, 2.75rem mobile), line-height 0.95
- Title `2.75rem` for section headings
- Lead `1.375rem`; body `1rem`/1.6; meta `0.875rem`
- Prose measure ≤ 65ch; tabular numerals everywhere

## Components

- `control`: 1px `--faint` outline, 2.75rem min height; on hover the outline goes to ink and tracking widens. `control-signal`: amber outline, fills amber on hover.
- Prompt `>` marks the active nav item, the selected filter, the active project row and links that act.
- Blinking block caret (`animate-caret`, stepped): hero name, 404, loading states.
- Signal meter: 20 cells of 5 points each; the unlit cells stay visible.
- Project queue: rows pull forward (ink + tracking) and a sticky preview shows the real screenshot unretouched; below `lg` every project is shown whole.
- Chat: a signal feed with a timestamp, the speaker and the line; no bubbles.

## Motion

- `DataField` canvas: three dust layers on two wave bands. Each nearer layer drifts at half the speed of the one behind it, and the front plane never moves.
- On load the points converge from noise in 1.6s (expo ease-out).
- The animation pauses when the tab is hidden; reduced motion draws a still frame.
- DPR is capped at 1.5, with 650 to 1600 points depending on width.
- Content enters once with `animate-rise`; there are no scattered effects.
