import { safeUrl } from '../../../internal/helpers/safe-url.js'

import type { Inline } from './ast.js'

export interface InlineOptions {
  /** Closes what is still open at the end, as a text that is still being written needs. */
  lenient: boolean
  /** Whether links are read. A link does not hold another link. */
  links?: boolean | undefined
}

interface Target {
  href: string
  title: string | undefined
  end: number
}

const escapable = /[!-/:-@[-`{-~]/
const word = /[\p{L}\p{N}]/u

function runLength(source: string, index: number, char: string): number {
  let end = index

  while (source.charAt(end) === char) {
    end += 1
  }

  return end - index
}

function closingTicks(source: string, from: number, size: number): number {
  let index = from

  while (index < source.length) {
    if (source.charAt(index) === '`') {
      const run = runLength(source, index, '`')

      if (run === size) {
        return index
      }

      index += run
    } else {
      index += 1
    }
  }

  return -1
}

function closingMarker(source: string, from: number, marker: string, size: number): number {
  let index = from

  while (index < source.length) {
    const char = source.charAt(index)

    if (char === '\\') {
      index += 2
    } else if (char === '`') {
      const run = runLength(source, index, '`')
      const close = closingTicks(source, index + run, run)

      index = close === -1 ? index + run : close + run
    } else if (char === marker) {
      const run = runLength(source, index, marker)
      const flanking =
        index > from &&
        !/\s/.test(source.charAt(index - 1)) &&
        (marker !== '_' || !word.test(source.charAt(index + run)))

      if (run === size && flanking) {
        return index
      }

      index += run
    } else {
      index += 1
    }
  }

  return -1
}

function closingBracket(source: string, open: number): number {
  let depth = 0
  let index = open

  while (index < source.length) {
    const char = source.charAt(index)

    if (char === '\\') {
      index += 1
    } else if (char === '`') {
      const run = runLength(source, index, '`')
      const close = closingTicks(source, index + run, run)

      index = close === -1 ? index + run - 1 : close + run - 1
    } else if (char === '[') {
      depth += 1
    } else if (char === ']') {
      depth -= 1

      if (depth === 0) {
        return index
      }
    }

    index += 1
  }

  return -1
}

function unescape(text: string): string {
  return text.replace(/\\([!-/:-@[-`{-~])/g, '$1')
}

function destination(source: string, open: number): Target | undefined {
  let index = open + 1

  while (source.charAt(index) === ' ') {
    index += 1
  }

  let href: string

  if (source.charAt(index) === '<') {
    const close = source.indexOf('>', index)

    if (close === -1) {
      return undefined
    }

    href = source.slice(index + 1, close)
    index = close + 1
  } else {
    const start = index
    let depth = 0

    while (index < source.length && !/\s/.test(source.charAt(index))) {
      const char = source.charAt(index)

      if (char === '\\') {
        index += 1
      } else if (char === '(') {
        depth += 1
      } else if (char === ')') {
        if (depth === 0) {
          break
        }

        depth -= 1
      }

      index += 1
    }

    href = source.slice(start, index)
  }

  while (source.charAt(index) === ' ') {
    index += 1
  }

  let title: string | undefined
  const quote = source.charAt(index)

  if (quote === '"' || quote === "'") {
    const close = source.indexOf(quote, index + 1)

    if (close === -1) {
      return undefined
    }

    title = unescape(source.slice(index + 1, close))
    index = close + 1

    while (source.charAt(index) === ' ') {
      index += 1
    }
  }

  return source.charAt(index) === ')' ? { href: unescape(href), title, end: index + 1 } : undefined
}

function trimUrl(url: string): string {
  let result = url

  for (;;) {
    const last = result.slice(-1)
    const open = result.split('(').length
    const close = result.split(')').length
    const unbalanced = last === ')' && close > open

    if (/[.,;:!?'"*_~]/.test(last) || unbalanced) {
      result = result.slice(0, -1)
    } else {
      return result
    }
  }
}

function plain(nodes: Inline[]): string {
  let result = ''

  for (const node of nodes) {
    if (node.type === 'text' || node.type === 'code') {
      result += node.value
    } else if (node.type === 'image') {
      result += node.alt
    } else if (node.type === 'break' || node.type === 'soft') {
      result += ' '
    } else {
      result += plain(node.children)
    }
  }

  return result
}

/**
 * Reads the inline Markdown of a text: emphasis, strong, strikethrough, code, links, images, and
 * the addresses written as they are. Raw HTML is not read: it stays text.
 */
export function parseInline(source: string, options: InlineOptions): Inline[] {
  const links = options.links ?? true
  const out: Inline[] = []
  let text = ''
  let index = 0

  function flush(): void {
    if (text !== '') {
      out.push({ type: 'text', value: text })
      text = ''
    }
  }

  function push(...nodes: Inline[]): void {
    flush()
    out.push(...nodes)
  }

  while (index < source.length) {
    const char = source.charAt(index)

    if (char === '\\') {
      const next = source.charAt(index + 1)

      if (next === '\n') {
        push({ type: 'break' })
        index += 2

        while (source.charAt(index) === ' ') {
          index += 1
        }
      } else if (escapable.test(next)) {
        text += next
        index += 2
      } else {
        text += char
        index += 1
      }
    } else if (char === '`') {
      const run = runLength(source, index, '`')
      const close = closingTicks(source, index + run, run)

      if (close !== -1 || (options.lenient && index + run < source.length)) {
        const end = close === -1 ? source.length : close
        const raw = source.slice(index + run, end).replace(/\n/g, ' ')
        const value = /^ .* $/.test(raw) && raw.trim() !== '' ? raw.slice(1, -1) : raw

        push({ type: 'code', value })
        index = close === -1 ? source.length : close + run
      } else {
        // A symbol that has just arrived at the end, with nothing after it, is not text yet.
        text += options.lenient && index + run >= source.length ? '' : '`'.repeat(run)
        index += run
      }
    } else if (char === '*' || char === '_' || char === '~') {
      const run = runLength(source, index, char)
      const size = char === '~' ? 2 : Math.min(run, 3)
      const after = source.charAt(index + run)
      const opens =
        (char !== '~' || run === 2) &&
        after !== '' &&
        !/\s/.test(after) &&
        (char !== '_' || index === 0 || !word.test(source.charAt(index - 1)))

      if (opens) {
        const start = index + size
        let close = closingMarker(source, start, char, size)
        let inner = ''

        if (close !== -1) {
          inner = source.slice(start, close)
        } else if (options.lenient) {
          close = source.length
          inner = source.slice(start).replace(/[*_~]+$/, '')
        }

        if (close !== -1 && inner !== '') {
          const children = parseInline(inner, options)
          const closing = close === source.length ? 0 : size

          if (char === '~') {
            push({ type: 'strike', children })
          } else if (size === 1) {
            push({ type: 'emphasis', children })
          } else if (size === 2) {
            push({ type: 'strong', children })
          } else {
            push({ type: 'emphasis', children: [{ type: 'strong', children }] })
          }

          index = close + closing
          continue
        }
      }

      text +=
        options.lenient && char !== '_' && index + run >= source.length ? '' : char.repeat(run)
      index += run
    } else if (char === '[' || (char === '!' && source.charAt(index + 1) === '[')) {
      const image = char === '!'
      const open = image ? index + 1 : index
      const close = closingBracket(source, open)
      const label = close === -1 ? '' : source.slice(open + 1, close)
      const target =
        close !== -1 && source.charAt(close + 1) === '('
          ? destination(source, close + 1)
          : undefined

      if (target && (links || image)) {
        const children = parseInline(label, { ...options, links: false })
        const safe = safeUrl(target.href, image)

        if (image) {
          push(
            safe
              ? { type: 'image', src: safe, alt: plain(children), title: target.title }
              : { type: 'text', value: plain(children) },
          )
        } else if (safe) {
          push({ type: 'link', href: safe, title: target.title, children })
        } else {
          push(...children)
        }

        index = target.end
      } else if (
        options.lenient &&
        close !== -1 &&
        source.charAt(close + 1) === '(' &&
        !source.slice(close + 2).includes(')')
      ) {
        // The address of the link is still arriving: show its text alone until it is whole.
        push(...parseInline(label, { ...options, links: false }))
        index = source.length
      } else {
        text += char
        index += 1
      }
    } else if (char === '<' && links) {
      const match = /^<((?:https?:\/\/|mailto:)[^\s<>]+)>/.exec(source.slice(index))

      if (match?.[1]) {
        push({
          type: 'link',
          href: match[1],
          title: undefined,
          children: [{ type: 'text', value: match[1] }],
        })
        index += match[0].length
      } else {
        text += char
        index += 1
      }
    } else if (char === 'h' && links && !word.test(source.charAt(index - 1))) {
      const match = /^https?:\/\/[^\s<]+/.exec(source.slice(index))
      const url = match ? trimUrl(match[0]) : ''

      if (url.length > 'https://'.length) {
        push({
          type: 'link',
          href: url,
          title: undefined,
          children: [{ type: 'text', value: url }],
        })
        index += url.length
      } else {
        text += char
        index += 1
      }
    } else if (char === '\n') {
      const hard = / {2,}$/.test(text)

      text = text.replace(/ +$/, '')
      push(hard ? { type: 'break' } : { type: 'soft' })
      index += 1

      while (source.charAt(index) === ' ') {
        index += 1
      }
    } else {
      text += char
      index += 1
    }
  }

  flush()

  return out
}
