import { describe, expect, it } from 'vitest'

import { parseInline } from '../../../../../source/components/content/markdown/helpers/inline.js'

const read = (source: string, lenient = false) => parseInline(source, { lenient })
const text = (value: string) => ({ type: 'text', value })

describe('parseInline', () => {
  it('reads emphasis, strong, both together, and strikethrough', () => {
    expect(read('*a* **b** ***c*** ~~d~~')).toEqual([
      { type: 'emphasis', children: [text('a')] },
      text(' '),
      { type: 'strong', children: [text('b')] },
      text(' '),
      { type: 'emphasis', children: [{ type: 'strong', children: [text('c')] }] },
      text(' '),
      { type: 'strike', children: [text('d')] },
    ])
  })

  it('nests emphasis in strong and the other way round', () => {
    expect(read('**a *b* c**')).toEqual([
      {
        type: 'strong',
        children: [text('a '), { type: 'emphasis', children: [text('b')] }, text(' c')],
      },
    ])
    expect(read('*a **b** c*')).toEqual([
      {
        type: 'emphasis',
        children: [text('a '), { type: 'strong', children: [text('b')] }, text(' c')],
      },
    ])
  })

  it('does not take math, spaces, or the inside of a word for emphasis', () => {
    expect(read('2 * 3 * 4')).toEqual([text('2 * 3 * 4')])
    expect(read('snake_case_name')).toEqual([text('snake_case_name')])
    expect(read('a * b')).toEqual([text('a * b')])
  })

  it('reads code, and what is inside it stays as it is', () => {
    expect(read('use `**not bold**` here')).toEqual([
      text('use '),
      { type: 'code', value: '**not bold**' },
      text(' here'),
    ])
    expect(read('`` a`b ``')).toEqual([{ type: 'code', value: 'a`b' }])
  })

  it('reads backslash escapes', () => {
    expect(read('\\*not\\* \\# a\\b')).toEqual([text('*not* # a\\b')])
  })

  it('reads links with a title, with brackets and parentheses in them', () => {
    expect(read('[a [b]](https://x.dev/a_(b) "T")')).toEqual([
      {
        type: 'link',
        href: 'https://x.dev/a_(b)',
        title: 'T',
        children: [text('a [b]')],
      },
    ])
  })

  it('reads formatting inside the text of a link', () => {
    expect(read('[**a**](/x)')).toEqual([
      {
        type: 'link',
        href: '/x',
        title: undefined,
        children: [{ type: 'strong', children: [text('a')] }],
      },
    ])
  })

  it('shows only the text of a link whose address is not safe', () => {
    expect(read('[click](javascript:alert(1))')).toEqual([text('click')])
    expect(read('![x](javascript:alert(1))')).toEqual([text('x')])
  })

  it('reads images', () => {
    expect(read('![a *chart*](https://x.dev/c.png "T")')).toEqual([
      { type: 'image', src: 'https://x.dev/c.png', alt: 'a chart', title: 'T' },
    ])
  })

  it('reads addresses written as they are, without their closing punctuation', () => {
    expect(read('see https://x.dev/a, and (https://x.dev/b).')).toEqual([
      text('see '),
      {
        type: 'link',
        href: 'https://x.dev/a',
        title: undefined,
        children: [text('https://x.dev/a')],
      },
      text(', and ('),
      {
        type: 'link',
        href: 'https://x.dev/b',
        title: undefined,
        children: [text('https://x.dev/b')],
      },
      text(').'),
    ])
    expect(read('<https://x.dev>')).toEqual([
      { type: 'link', href: 'https://x.dev', title: undefined, children: [text('https://x.dev')] },
    ])
  })

  it('does not put a link inside a link', () => {
    expect(read('[see https://x.dev](/a)')).toEqual([
      { type: 'link', href: '/a', title: undefined, children: [text('see https://x.dev')] },
    ])
  })

  it('leaves HTML as text', () => {
    expect(read('<script>alert(1)</script> <b>x</b>')).toEqual([
      text('<script>alert(1)</script> <b>x</b>'),
    ])
  })

  it('reads line breaks: soft, with two spaces, and with a backslash', () => {
    expect(read('a\nb')).toEqual([text('a'), { type: 'soft' }, text('b')])
    expect(read('a  \nb')).toEqual([text('a'), { type: 'break' }, text('b')])
    expect(read('a\\\nb')).toEqual([text('a'), { type: 'break' }, text('b')])
  })

  describe('while the text is still arriving', () => {
    it('leaves open symbols as they are by default', () => {
      expect(read('a **bold')).toEqual([text('a **bold')])
      expect(read('a `code')).toEqual([text('a `code')])
    })

    it('closes what is open at the end', () => {
      expect(read('a **bold', true)).toEqual([
        text('a '),
        { type: 'strong', children: [text('bold')] },
      ])
      expect(read('a *it', true)).toEqual([
        text('a '),
        { type: 'emphasis', children: [text('it')] },
      ])
      expect(read('a ~~gone', true)).toEqual([
        text('a '),
        { type: 'strike', children: [text('gone')] },
      ])
      expect(read('a `code', true)).toEqual([text('a '), { type: 'code', value: 'code' }])
    })

    it('does not show the symbol that is about to close', () => {
      expect(read('**bold*', true)).toEqual([{ type: 'strong', children: [text('bold')] }])
    })

    it('shows the text of a link while its address arrives', () => {
      expect(read('see [the docs](https://x.d', true)).toEqual([text('see '), text('the docs')])
      expect(read('see [the docs](', true)).toEqual([text('see '), text('the docs')])
      expect(read('see [the docs', true)).toEqual([text('see [the docs')])
    })

    it('does not open emphasis with a symbol that stands alone', () => {
      expect(read('a * b', true)).toEqual([text('a * b')])
      expect(read('a * ', true)).toEqual([text('a * ')])
    })

    it('hides a symbol that has just arrived at the end', () => {
      expect(read('a **', true)).toEqual([text('a ')])
      expect(read('a `', true)).toEqual([text('a ')])
      expect(read('a ~~', true)).toEqual([text('a ')])
      expect(read('a **', false)).toEqual([text('a **')])
    })
  })
})
