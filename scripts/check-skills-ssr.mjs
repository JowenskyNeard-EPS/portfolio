import { existsSync, readFileSync } from 'node:fs'

const HTML_PATH = '.next/server/app/index.html'
const CONTENT_PATH = 'src/content/skills.ts'
const FOCUSABLE_PATTERN = /<(?:a|button|input)[\s>]|\stabindex=/gi

const fail = (messages) => {
  console.error(`check-skills-ssr failed (${HTML_PATH}):\n- ${messages.join('\n- ')}`)
  process.exit(1)
}
const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

if (!existsSync(HTML_PATH)) {
  fail(['prerendered HTML not found, run next build first'])
}
const html = readFileSync(HTML_PATH, 'utf8')
const content = readFileSync(CONTENT_PATH, 'utf8')
const groupNames = [...content.matchAll(/\bname:\s*'([^']+)'/g)].map((match) => match[1])
const groupedList = html.match(/<dl[^>]*>[\s\S]*?<\/dl>/)?.[0] ?? ''
const errors = []

if (groupNames.length === 0) {
  errors.push(`no group names parsed from ${CONTENT_PATH}`)
}
for (const name of groupNames) {
  if (!groupedList.includes(`>${escapeHtml(name)}</dt>`)) {
    errors.push(`grouped list is missing skill group "${name}"`)
  }
}

const graphTags = html.match(/<svg[^>]*\sdata-skills-graph[^>]*>/g) ?? []
if (graphTags.length !== 1) {
  errors.push(`expected 1 element with data-skills-graph, found ${graphTags.length}`)
} else if (!graphTags[0].includes('aria-hidden="true"')) {
  errors.push('the data-skills-graph svg is not aria-hidden="true"')
}

const graphStart = graphTags.length === 1 ? html.indexOf(graphTags[0]) : -1
const graphMarkup = graphStart < 0 ? '' : html.slice(graphStart, html.indexOf('</svg>', graphStart))
const focusableCount = graphMarkup.match(FOCUSABLE_PATTERN)?.length ?? 0
if (focusableCount > 0) {
  errors.push(`found ${focusableCount} focusable element(s) inside the skills graph svg`)
}

if (errors.length > 0) {
  fail(errors)
}
process.stdout.write(`check-skills-ssr: ${groupNames.length} groups listed, graph aria-hidden, 0 focusable\n`)
