# Visual regression (VRT)

Every Storybook story is screenshotted in `dark` and `light` on each pull request. A visual change that is not in the baselines fails CI and uploads a diff.

## How it works

- `npm run storybook:build` writes `storybook-static/`. `scripts/vrt/serve.mjs` serves it on `127.0.0.1:6106`. Set `VRT_PORT` to change the port.
- `storyIndex.ts` reads `storybook-static/index.json` and lists every entry of type `story`, skipping the tag `no-vrt`. Other tests can reuse it.
- `stories.spec.ts` opens `iframe.html?id=<id>&viewMode=story&globals=theme:<theme>` for each story and theme and screenshots `#storybook-root`. The token gallery (`design-system-tokens--all`) is photographed as a full page.
- `interactions.spec.ts` uses real events (`hover`, `Tab`, `click`) for Button, Link, Tag and Disclosure, in both themes. Story ids come from the index by title and name.
- Fixed setup: Chromium, 1280x800, `reducedMotion: 'reduce'`, CSS animations disabled, wait for the story render to finish, the root to have children and `document.fonts` to be loaded. No retries.
- Tolerance: `maxDiffPixelRatio` 0.001 and per-pixel `threshold` 0.02. See `playwright.config.ts`.
- Baselines live in `tests/vrt/__snapshots__/<theme>/{stories,interactions}/`.

## Review a diff

CI failure: open the run, download the `vrt-report` artifact. `test-results/<test>/` holds `*-expected.png`, `*-actual.png` and `*-diff.png`. `playwright-report/index.html` shows the same side by side.

Locally, after a Docker run, open `playwright-report/index.html` or the files in `test-results/`.

## Update baselines

Change a baseline only for an intentional visual change, in the same PR, and explain it in the PR text.

Docker (needs Docker running):

```
npm run vrt:update
```

It builds Storybook, deletes `tests/vrt/__snapshots__`, runs Playwright in `mcr.microsoft.com/playwright:v<version>-noble` (linux/amd64) and writes new baselines. Commit the changed PNGs.

No Docker: run the **VRT update baselines** workflow (Actions, Run workflow) on your branch. Download the `vrt-baselines` artifact and replace `tests/vrt/__snapshots__` with it. The workflow never commits.

To check a branch against the baselines on a Mac, use `npm run vrt:docker`. `npm run vrt` runs on the host and will not match the Linux baselines on macOS.

## Skip a story

Add the tag to the story meta or the story:

```ts
export const Animated: Story = { tags: ['no-vrt'] }
```

Use it only for a story that cannot render the same pixels twice. Say why in a comment next to the tag.

## Why Linux only

Fonts, text anti-aliasing and font hinting differ between macOS, Windows and Linux, so the same page produces different pixels. Baselines are made only inside the Playwright Docker image, which is the image the CI job runs in. The `@playwright/test` version, the Docker tag in `scripts/vrt/docker.mjs` (read from `package.json`) and the `container.image` tag in `.github/workflows/ci.yml` (the `visual` and `a11y` jobs) and `vrt-update.yml` must change together.
