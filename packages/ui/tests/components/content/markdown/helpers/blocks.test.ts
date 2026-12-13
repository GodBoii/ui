import { describe, expect, it } from 'vitest'

import { parseBlocks } from '../../../../../source/components/content/markdown/helpers/blocks.js'

describe('parseBlocks', () => {
  it('reads headings by level and leaves a hash with no space as text', () => {
    expect(parseBlocks('# One\n\n### Three ##\n\n#hashtag')).toEqual([
      { type: 'heading', level: 1, text: 'One' },
      { type: 'heading', level: 3, text: 'Three' },
      { type: 'paragraph', text: '#hashtag' },
    ])
  })

  it('joins the lines of a paragraph and splits paragraphs at a blank line', () => {
    expect(parseBlocks('one\ntwo\n\nthree')).toEqual([
      { type: 'paragraph', text: 'one\ntwo' },
      { type: 'paragraph', text: 'three' },
    ])
  })

  it('reads fenced code with its language, and keeps what looks like Markdown inside', () => {
    expect(parseBlocks('```ts\nconst a = 1\n# not a heading\n```\nafter')).toEqual([
      { type: 'code', language: 'ts', value: 'const a = 1\n# not a heading', closed: true },
      { type: 'paragraph', text: 'after' },
    ])
  })

  it('holds the rest of the text in a fence that is not closed yet', () => {
    expect(parseBlocks('```py\nprint(1)\n\nprint(2)')).toEqual([
      { type: 'code', language: 'py', value: 'print(1)\n\nprint(2)', closed: false },
    ])
  })

  it('closes a fence only with one as long as the opening one', () => {
    expect(parseBlocks('````\n```\n````')).toEqual([
      { type: 'code', language: undefined, value: '```', closed: true },
    ])
  })

  it('reads quotes, which hold blocks', () => {
    expect(parseBlocks('> # Title\n> text')).toEqual([
      {
        type: 'quote',
        children: [
          { type: 'heading', level: 1, text: 'Title' },
          { type: 'paragraph', text: 'text' },
        ],
      },
    ])
  })

  it('reads rules, and does not take a list for one', () => {
    expect(parseBlocks('---\n\n* * *\n\n- item')).toMatchObject([
      { type: 'rule' },
      { type: 'rule' },
      { type: 'list' },
    ])
  })

  describe('lists', () => {
    it('reads bullet lists and ordered lists with their first number', () => {
      expect(parseBlocks('- a\n- b')).toMatchObject([
        { type: 'list', ordered: false, items: [{}, {}] },
      ])
      expect(parseBlocks('3. a\n4. b')).toMatchObject([{ type: 'list', ordered: true, start: 3 }])
    })

    it('starts another list when the marker changes', () => {
      expect(parseBlocks('- a\n* b')).toHaveLength(2)
      expect(parseBlocks('1. a\n1) b')).toHaveLength(2)
    })

    it('nests the lists that are indented under an item', () => {
      const [list] = parseBlocks('- a\n  - b\n    - c\n- d')

      expect(list).toMatchObject({ type: 'list', items: [{}, {}] })

      if (list?.type === 'list') {
        const [first] = list.items
        const nested = first?.children[1]

        expect(first?.children[0]).toEqual({ type: 'paragraph', text: 'a' })
        expect(nested).toMatchObject({
          type: 'list',
          items: [{ children: [{ text: 'b' }, { type: 'list' }] }],
        })
      }
    })

    it('nests a list that is indented only by two spaces under an ordered item', () => {
      const [list] = parseBlocks('1. a\n  - b\n2. c')

      expect(list).toMatchObject({
        type: 'list',
        ordered: true,
        items: [{ children: [{}, { type: 'list' }] }, {}],
      })
    })

    it('reads tasks and takes their mark out of the text', () => {
      expect(parseBlocks('- [x] done\n- [ ] todo\n- plain')).toMatchObject([
        {
          items: [
            { checked: true, children: [{ text: 'done' }] },
            { checked: false, children: [{ text: 'todo' }] },
            { checked: null, children: [{ text: 'plain' }] },
          ],
        },
      ])
    })

    it('is loose when the items are separated by a blank line', () => {
      expect(parseBlocks('- a\n- b')).toMatchObject([{ loose: false }])
      expect(parseBlocks('- a\n\n- b')).toMatchObject([{ loose: true }])
    })

    it('continues an item with a line that is not indented, and with code under it', () => {
      expect(parseBlocks('- a\ncontinues\n- b')).toMatchObject([
        { items: [{ children: [{ text: 'a\ncontinues' }] }, {}] },
      ])
      expect(parseBlocks('1. step\n\n   ```sh\n   run\n   ```\n2. next')).toMatchObject([
        { items: [{ children: [{ type: 'paragraph' }, { type: 'code', value: 'run' }] }, {}] },
      ])
    })

    it('lets a list interrupt a paragraph only when it can be read as one', () => {
      expect(parseBlocks('text\n- item')).toMatchObject([{ type: 'paragraph' }, { type: 'list' }])
      expect(parseBlocks('text\n2. not a list')).toEqual([
        { type: 'paragraph', text: 'text\n2. not a list' },
      ])
    })
  })

  describe('tables', () => {
    it('reads the header, the alignment, and the rows', () => {
      expect(
        parseBlocks('| a | b | c |\n| :-- | :-: | --: |\n| 1 | 2 | 3 |\n| 4 | 5 | 6 |'),
      ).toEqual([
        {
          type: 'table',
          align: ['start', 'center', 'end'],
          header: ['a', 'b', 'c'],
          rows: [
            ['1', '2', '3'],
            ['4', '5', '6'],
          ],
        },
      ])
    })

    it('reads tables with no outer pipes, pads short rows, and unescapes pipes', () => {
      expect(parseBlocks('a | b\n--- | ---\n| 1\nx \\| y | z')).toMatchObject([
        {
          header: ['a', 'b'],
          align: [null, null],
          rows: [
            ['1', ''],
            ['x | y', 'z'],
          ],
        },
      ])
    })

    it('is a paragraph until the line that divides the header arrives', () => {
      expect(parseBlocks('| a | b |')).toEqual([{ type: 'paragraph', text: '| a | b |' }])
      expect(parseBlocks('| a | b |\n| - |')).toEqual([
        { type: 'paragraph', text: '| a | b |\n| - |' },
      ])
    })

    it('ends at a blank line', () => {
      expect(parseBlocks('| a |\n| - |\n| 1 |\n\ntext')).toMatchObject([
        { type: 'table' },
        { type: 'paragraph' },
      ])
    })
  })

  it('reads Windows line breaks and an empty text', () => {
    expect(parseBlocks('a\r\n\r\nb')).toHaveLength(2)
    expect(parseBlocks('')).toEqual([])
  })
})
