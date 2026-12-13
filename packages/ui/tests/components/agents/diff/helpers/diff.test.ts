import { describe, expect, it } from 'vitest'

import {
  collapse,
  count,
  diffLines,
  parsePatch,
} from '../../../../../source/components/agents/diff/helpers/diff.js'

describe('diffLines', () => {
  it('finds what was added and what was removed', () => {
    expect(diffLines('a\nb\nc', 'a\nx\nc')).toEqual([
      { kind: 'context', text: 'a' },
      { kind: 'removed', text: 'b' },
      { kind: 'added', text: 'x' },
      { kind: 'context', text: 'c' },
    ])
  })

  it('finds lines that moved as a removal and an addition', () => {
    const lines = diffLines('a\nb\nc\nd', 'a\nc\nd\nb')

    expect(count(lines)).toEqual({ added: 1, removed: 1 })
  })

  it('shows everything as added from an empty text, and as removed to one', () => {
    expect(diffLines('', 'a\nb')).toEqual([
      { kind: 'added', text: 'a' },
      { kind: 'added', text: 'b' },
    ])
    expect(diffLines('a', '')).toEqual([{ kind: 'removed', text: 'a' }])
  })

  it('finds no change in equal texts', () => {
    expect(count(diffLines('a\nb', 'a\nb'))).toEqual({ added: 0, removed: 0 })
  })

  it('still answers for texts too long to compare line by line', () => {
    const before = Array.from({ length: 2500 }, (_, index) => `old ${String(index)}`).join('\n')
    const after = Array.from({ length: 2500 }, (_, index) => `new ${String(index)}`).join('\n')

    expect(count(diffLines(before, after))).toEqual({ added: 2500, removed: 2500 })
  })
})

describe('parsePatch', () => {
  it('reads the hunks and leaves out the headers of the file', () => {
    const patch = [
      'diff --git a/x.ts b/x.ts',
      'index 1..2 100644',
      '--- a/x.ts',
      '+++ b/x.ts',
      '@@ -1,3 +1,3 @@',
      ' keep',
      '-old',
      '+new',
      ' end',
    ].join('\n')

    expect(parsePatch(patch)).toEqual([
      { kind: 'hunk', text: '@@ -1,3 +1,3 @@' },
      { kind: 'context', text: 'keep' },
      { kind: 'removed', text: 'old' },
      { kind: 'added', text: 'new' },
      { kind: 'context', text: 'end' },
    ])
  })

  it('keeps a line that starts with dashes inside a hunk', () => {
    expect(parsePatch('@@ -1 +1 @@\n--- a rule\n+--- b rule')).toEqual([
      { kind: 'hunk', text: '@@ -1 +1 @@' },
      { kind: 'removed', text: '-- a rule' },
      { kind: 'added', text: '--- b rule' },
    ])
  })
})

describe('collapse', () => {
  it('keeps the changes with the lines around them and marks what it leaves out', () => {
    const lines = diffLines(
      Array.from({ length: 20 }, (_, index) => `line ${String(index)}`).join('\n'),
      Array.from({ length: 20 }, (_, index) =>
        index === 10 ? 'changed' : `line ${String(index)}`,
      ).join('\n'),
    )
    const shown = collapse(lines, 2)

    expect(shown.map((line) => line.kind)).toEqual([
      'hunk',
      'context',
      'context',
      'removed',
      'added',
      'context',
      'context',
      'hunk',
    ])
  })

  it('leaves out nothing with a window that reaches the whole text', () => {
    const lines = diffLines('a\nb\nc', 'a\nx\nc')

    expect(collapse(lines, Infinity)).toEqual(lines)
  })
})
