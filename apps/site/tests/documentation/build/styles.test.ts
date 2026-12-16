import { describe, expect, it } from 'vitest'

import {
  parseStyleReference,
  readStyleReferences,
  withComponentStyles,
} from '../../../source/documentation/build/styles.ts'
import { stylesMarkdown } from '../../../source/documentation/style-reference.ts'
import type { DocumentationPage } from '../../../source/documentation/types.ts'

const button: DocumentationPage = {
  path: '/documentation/components/button',
  file: 'components/actions/button/index.mdx',
  frontmatter: { title: 'Button' },
}

describe('style references', () => {
  it('extracts selectors, states, conditions and theme tokens without private declarations', () => {
    const reference = parseStyleReference(
      'button.css',
      `@layer m4x {
        .m4x-button { --_fill: red; color: var(--m4x-color-text); }
        @media (hover: hover) {
          .m4x-button:hover { color: var(--_fill); }
        }
        /* @private */
        .m4x-button__internal { color: red; }
        @keyframes pulse { from { opacity: 0; } }
      }`,
    )

    expect(reference.rules).toEqual([
      {
        selector: '.m4x-button',
        conditions: [],
        properties: ['color'],
        tokens: ['--m4x-color-text'],
      },
      {
        selector: '.m4x-button:hover',
        conditions: ['@media (hover: hover)'],
        properties: ['color'],
        tokens: [],
      },
    ])
    expect(reference.example).toContain('.m4x-button {')
    expect(stylesMarkdown([reference])).toContain('.m4x-button:hover')
    expect(stylesMarkdown([reference])).not.toContain('__internal')
  })

  it('reads the component stylesheet and explicitly shared styles', async () => {
    const references = await readStyleReferences({
      ...button,
      frontmatter: { ...button.frontmatter, styleSources: ['fields/field/field.css'] },
    })

    expect(references.map(({ file }) => file)).toEqual([
      'actions/button/button.css',
      'fields/field/field.css',
    ])
    expect(references[0]?.rules.some(({ selector }) => selector.includes(':focus-visible'))).toBe(
      true,
    )
  })

  it('inserts the section only on component pages', () => {
    const source = '## Parts\n\n## Types\n'
    expect(withComponentStyles(source, button)).toBe(
      '## Parts\n\n## Styles\n\n<ApiStyles />\n\n## Types\n',
    )
    expect(withComponentStyles(source, { ...button, file: 'guide/index.mdx' })).toBe(source)
  })
})
