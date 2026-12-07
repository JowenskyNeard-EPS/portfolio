# Design tokens

Color is defined once, in OKLCH, in `tokens.json`. A generator turns it into CSS for two themes.

```
design-tokens/tokens.json      source (W3C design-token format)
design-tokens/contrast.json    required contrast pairs, applied to every theme
scripts/tokens/build.mjs       writes src/styles/tokens.generated.{css,ts} and tokenModel.generated.ts
scripts/tokens/check.mjs       round trip, gamut, drift, contrast (exit 1 on failure)
scripts/tokens/tokens.test.mjs node --test wrapper around the same checks
```

## Layers

| Layer | CSS names | Rule |
| --- | --- | --- |
| Ramp | `--color-neutral-50..950`, `--color-signal-50..950` | Lightness, chroma, hue per step. Out-of-gamut steps are chroma-reduced by the generator. |
| Palette | `--color-void`, `ink`, `paper`, `mist`, `signal`, `on-signal`, `text` | Fixed colors. Each is a ramp step (pinned to its legacy hex) or an explicit override (`text`). |
| Semantic | `--color-surface`, `surface-raised`, `on-surface`, `on-surface-muted`, `border`, `accent`, `on-accent`, `focus` | Flip per theme. New components use these. |

`tokenModel.generated.ts` holds the same model as plain data (ramps, palette, roles per theme, contrast results). The Storybook color docs read it, so they cannot drift from the CSS.

Each palette color also has `--color-<name>-srgb` (hex). three.js 0.182 cannot parse `oklch()`, so the hero scene reads those.

## Themes

`:root` and `[data-theme='dark']` are today's site. `[data-theme='light']` is for Storybook and future use; the site does not switch themes. Storybook has a Theme toolbar (dark, light) that sets `data-theme`.

## Workflow

1. Edit `tokens.json` (or `contrast.json`).
2. `npm run tokens:build`.
3. `npm run tokens:check` and `npm run tokens:test`.
4. Commit the source and all three generated files. CI rebuilds and fails if the generated files differ.

## Browser support

`oklch()` is the baseline. Browsers without it get hex from an `@supports not (color: oklch(0 0 0))` block.

## Contrast

WCAG 2.x ratios gate CI: 4.5 for text, 3 for UI. APCA Lc is printed for information only.
