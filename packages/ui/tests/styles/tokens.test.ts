import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

const sourceRoot = path.join(import.meta.dirname, '../../source')

function stylesheets(folder: string): string[] {
  return readdirSync(path.join(sourceRoot, folder), { encoding: 'utf8', recursive: true })
    .filter((file) => file.endsWith('.css'))
    .map((file) => path.join(folder, file))
}

const read = (file: string): string => readFileSync(path.join(sourceRoot, file), 'utf8')
const tokens = stylesheets('styles/tokens').map(read).join('\n')
const consumers = [...stylesheets('components'), 'styles/index.css']
  .map((file) => ({ file, css: read(file) }))
  .filter(({ file }) => !file.includes('stories'))

/** What each token of the system that themes use to restyle a whole surface is read by. */
const expected: { [token: string]: string[] } = {
  '--m4x-blur-floating': ['internal/styles/floating-surface.css'],
  '--m4x-opacity-hover': ['actions/button/button.css'],
  '--m4x-opacity-pressed': ['actions/button/button.css'],
  '--m4x-opacity-disabled': ['actions/button/button.css', 'selection/switch/switch.css'],
  '--m4x-image-primary': ['actions/button/button.css', 'selection/checkbox/checkbox.css'],
  '--m4x-font-family-display': ['text/heading/heading.css', 'content/card/card.css'],
  '--m4x-color-link': ['navigation/link/link.css'],
  '--m4x-color-selection': ['../styles/index.css'],
}

describe('tokens a theme can set', () => {
  it.each(Object.entries(expected))('%s is declared and read where it matters', (token, files) => {
    expect(tokens).toContain(`${token}:`)

    for (const file of files) {
      const found = consumers.find((item) => item.file.endsWith(file.replace('../', '')))

      expect(found?.css, `${file} does not read ${token}`).toContain(`var(${token}`)
    }
  })

  it('gives a page picture to the pages that paint the page', () => {
    expect(tokens).toContain('--m4x-image-background:')
  })

  it('keeps the blur of floating surfaces off for people who prefer less transparency', () => {
    const css = read('components/internal/styles/floating-surface.css')

    expect(css).toMatch(/prefers-reduced-transparency: reduce\)[\s\S]*backdrop-filter: none/)
  })

  it('leaves no literal opacity on a disabled control that has a token for it', () => {
    const literal = consumers.filter(({ css }) =>
      /\[data-disabled\][^{]*\{[^}]*opacity: 0\.[0-9]+/.test(css),
    )

    expect(literal.map(({ file }) => file)).toEqual([])
  })
})
