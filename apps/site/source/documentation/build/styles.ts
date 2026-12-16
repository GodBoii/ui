import { readdir, readFile } from 'node:fs/promises'
import { basename, join, posix } from 'node:path'

import postcss, { type AnyNode, type Rule } from 'postcss'

import { isComponentPage } from '../component-pages.ts'
import { styleExample, type StyleReference, type StyleRule } from '../style-reference.ts'
import type { DocumentationPage } from '../types.ts'

const components = join(process.cwd(), '..', '..', 'packages', 'ui', 'source', 'components')

/** Adds the generated section to component pages in both HTML and Markdown. */
export function withComponentStyles(source: string, page: DocumentationPage): string {
  if (!isComponentPage(page)) return source

  const section = '## Styles\n\n<ApiStyles />\n\n'
  const next = /^## (?:Types|Keyboard|Accessibility)[ \t]*$/m.exec(source)

  return next
    ? source.slice(0, next.index) + section + source.slice(next.index)
    : `${source.trimEnd()}\n\n${section}`
}

function conditionsOf(rule: Rule): string[] {
  const conditions: string[] = []
  let parent: AnyNode | undefined = rule.parent

  while (parent) {
    if (parent.type === 'atrule' && parent.name !== 'layer') {
      conditions.unshift(`@${parent.name} ${parent.params}`)
    }
    parent = parent.parent
  }

  return conditions
}

/** Reads public BEM selectors and theme tokens from a component stylesheet.
 * A preceding @private comment excludes a rule and its implementation details.
 */
export function parseStyleReference(file: string, source: string): StyleReference {
  const rules: StyleRule[] = []
  const root = postcss.parse(source, { from: file })
  const localProperties = new Set<string>()
  root.walkDecls((declaration) => {
    if (declaration.prop.startsWith('--')) localProperties.add(declaration.prop)
  })

  root.walkRules((rule) => {
    const previous = rule.prev()
    if (previous?.type === 'comment' && previous.text.trim() === '@private') return
    if (conditionsOf(rule).some((condition) => /keyframes\b/.test(condition))) return

    const properties = new Set<string>()
    const tokens = new Set<string>()
    rule.walkDecls((declaration) => {
      if (declaration.prop.startsWith('--')) return
      properties.add(declaration.prop)
      for (const match of declaration.value.matchAll(/var\(\s*(--m4x-[\w-]+)/g)) {
        if (match[1] && !localProperties.has(match[1])) tokens.add(match[1])
      }
    })

    for (const selector of rule.selectors) {
      if (!/\.m4x-[a-z][\w-]*/.test(selector) || properties.size === 0) continue
      rules.push({
        selector,
        conditions: conditionsOf(rule),
        properties: [...properties],
        tokens: [...tokens],
      })
    }
  })

  const name = basename(file, '.css')
  const rootSelector = rules.find(({ selector }) => selector === `.m4x-${name}`)?.selector

  return { file, rules, example: styleExample(rootSelector) }
}

/** Reads the component's own CSS and any shared styles explicitly listed by the page. */
export async function readStyleReferences(page: DocumentationPage): Promise<StyleReference[]> {
  if (!isComponentPage(page)) return []

  const directory = posix.dirname(page.file.slice('components/'.length))
  const files: string[] = []

  async function collect(relative: string): Promise<void> {
    let entries
    try {
      entries = await readdir(join(components, relative), { withFileTypes: true })
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return
      throw error
    }

    for (const entry of entries) {
      const path = posix.join(relative, entry.name)
      if (entry.isDirectory()) await collect(path)
      else if (entry.isFile() && entry.name.endsWith('.css')) files.push(path)
    }
  }

  await collect(directory)
  const shared = [
    ...(page.file.startsWith('components/illustrations/')
      ? ['illustrations/illustrations.css']
      : []),
    ...(page.frontmatter.styleSources ?? []),
  ]
  return Promise.all(
    [...new Set([...files.sort(), ...shared])].map(async (file) =>
      parseStyleReference(file, await readFile(join(components, file), 'utf8')),
    ),
  )
}
