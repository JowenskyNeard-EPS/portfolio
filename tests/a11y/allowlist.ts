/**
 * The only place an accessibility rule or selector is switched off.
 *
 * Policy: never add an entry to make CI green without a written reason here
 * and a note in the PR text. Every entry says what it hides and why that is
 * not a defect in our components. An entry that no longer applies is deleted.
 */

/** WCAG tags every scan runs. */
export const AXE_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
] as const

/** Rules switched off, with the reason for each. `color-contrast` is never listed. */
export const DISABLED_RULES: Readonly<Record<string, string>> = {
  'landmark-one-main':
    'Page-level rule. The preview iframe of a story or docs page is a fragment, not a page, so it has no <main>. The real site layout owns the landmark.',
  'page-has-heading-one':
    'Page-level rule. A single component story has no <h1>; the real site page supplies it.',
  region:
    'Page-level rule. Stories render bare components outside landmarks by design. Content inside real pages sits in the site layout landmarks.',
}

interface ExcludedSelector {
  selector: string
  reason: string
}

/** Selectors left out of every scan, with the reason for each. */
export const EXCLUDED_SELECTORS: readonly ExcludedSelector[] = [
  {
    selector: '.rejt-tree',
    reason:
      "Storybook's own object editor in the Controls table (react-editable-json-tree) renders <li> without a <ul>. It appears when a prop is an array of nodes, for example Disclosure `children`. It is Storybook markup, not one of our components. Fails `listitem`.",
  },
  {
    selector: '.docblock-argstable span[aria-hidden="true"]',
    reason:
      "Storybook's boolean Control labels (True/False) in the docs ArgTypes table use Storybook chrome colors (~3.6:1 light, ~4.4:1 dark). Not our component UI. Appears only on docs pages that expose a boolean Control (Button, Disclosure, DrawOnSvg). Fails `color-contrast`.",
  },
]
