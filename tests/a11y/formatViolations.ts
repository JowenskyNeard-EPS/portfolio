import type { NodeResult, Result } from 'axe-core'

import type { Theme } from '../vrt/storyIndex'

const MAX_HTML_LENGTH = 200
const MAX_NODES_PER_VIOLATION = 5

const truncate = (text: string): string => {
  const singleLine = text.replace(/\s+/g, ' ').trim()
  if (singleLine.length <= MAX_HTML_LENGTH) return singleLine
  return `${singleLine.slice(0, MAX_HTML_LENGTH)}…`
}

const readReason = (node: NodeResult): string | undefined =>
  [...node.any, ...node.all, ...node.none][0]?.message

const formatViolation = (violation: Result): string => {
  const nodes = violation.nodes.slice(0, MAX_NODES_PER_VIOLATION)
  const hiddenNodeCount = violation.nodes.length - nodes.length
  const lines = [
    `  - ${violation.id} (${violation.impact ?? 'unknown'}): ${violation.help}`,
    `    ${violation.helpUrl}`,
  ]

  for (const node of nodes) {
    lines.push(`    selector: ${node.target.join(' ')}`)
    lines.push(`    why:      ${readReason(node) ?? 'see axe-results.json'}`)
    lines.push(`    html:     ${truncate(node.html)}`)
  }
  if (hiddenNodeCount > 0) {
    lines.push(`    ... and ${hiddenNodeCount} more element(s)`)
  }
  return lines.join('\n')
}

/** One readable block per failing page: id, theme, then each rule with its elements. */
export const formatViolations = (
  pageId: string,
  theme: Theme,
  violations: Result[],
): string =>
  [
    `${violations.length} accessibility violation(s) in ${pageId} (${theme})`,
    ...violations.map(formatViolation),
  ].join('\n')
