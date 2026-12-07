# Accessibility checks

Every Storybook story and docs page is scanned with axe-core in `dark` and `light` on each pull request. Any violation, of any impact, fails the `Accessibility` CI job. A second spec asserts the accessibility contracts documented for Button, Link and Disclosure with real keyboard and mouse events.

## What is checked

- `stories.a11y.spec.ts` opens every `story` and every `docs` entry from `storybook-static/index.json` in both themes and runs axe-core with the tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`. `color-contrast` is on. Stories are scanned inside `#storybook-root`. Docs pages are scanned inside `#storybook-docs`.
- `components.spec.ts` asserts:
  - Disclosure: `aria-controls` resolves to an element when collapsed, when expanded and right after each toggle. A collapsed panel is not reachable by Tab. The region is named by its trigger.
  - Button: a disabled Button is skipped by Tab. Enter and Space each fire exactly one click.
  - Link: an external link has "opens in a new tab" in its accessible name, `target="_blank"` and `rel="noopener noreferrer"`. An internal link has none of that.
  - Focus: Button, Link and the Disclosure trigger show a solid outline at least 2px wide, in both themes.
- Same setup as VRT: Chromium, 1280x800, `reducedMotion: 'reduce'`, the `openStory` helper (and `openDocs` for docs) from `tests/vrt/storyPage.ts`, no retries.

## How it is separated from VRT

`npx playwright test` reads `playwright.config.ts` (`testDir: tests/vrt`) and never runs these specs. `playwright.a11y.config.ts` has `testDir: tests/a11y` and is run with `--config`. Browser setup is shared in `tests/browserSetup.ts`. The a11y config serves Storybook on port 6107 (`A11Y_PORT`), writes `a11y-report/` and `test-results-a11y/`, and never touches `playwright-report/` or `test-results/`.

## Run

```
npm run a11y          # builds Storybook, runs on the host
npm run a11y:docker   # builds Storybook, runs in the pinned Playwright image
```

Docker runs the same image as CI. Axe results do not depend on font rendering, so the host run is enough while working, but a host Chromium must match the pinned `@playwright/test` (`npx playwright install chromium`).

## Read a failure

Each failing test prints one block:

```
2 accessibility violation(s) in ui-button--default (light)
  - color-contrast (serious): Elements must meet minimum color contrast ratio thresholds
    https://dequeuniversity.com/rules/axe/...
    selector: #storybook-root button
    html:     <button type="button" class="...">Send a message</button>
```

It names the story or docs id, the theme, the rule, the impact, a short help text, the selector and a truncated HTML snippet. The full axe result is attached to the test as `axe-results.json`. In CI download the `a11y-report` artifact and open `a11y-report/index.html`.

Fix the component CSS or markup. Use semantic tokens only.

## Allowlist policy

All switched-off rules and excluded selectors live in `allowlist.ts`, each with a written reason. Never add an entry to make CI green without a written reason there and a note in the PR text. An entry that no longer applies is deleted. `color-contrast` is never disabled.

Current entries: the page-level rules `landmark-one-main`, `page-has-heading-one` and `region` (a story is a fragment, not a page), and the selector `.rejt-tree` (Storybook's own Controls object editor).
