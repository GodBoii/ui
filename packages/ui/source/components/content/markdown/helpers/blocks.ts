import type { Alignment, Block, ListItem } from './ast.js'

interface ItemStart {
  indent: number
  offset: number
  rest: string
  ordered: boolean
  marker: string
  number: number
}

const fence = /^( {0,3})(`{3,}|~{3,})[ \t]*([^\s`]*)[^`]*$/
const heading = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/
const rule = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/
const quote = /^ {0,3}>/
const item = /^( {0,3})(?:([-+*])|(\d{1,9})([.)]))( +|$)/
const divider = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/

function blank(line: string): boolean {
  return line.trim() === ''
}

function indentation(line: string): number {
  return line.length - line.trimStart().length
}

function itemStart(line: string): ItemStart | undefined {
  const match = item.exec(line)

  if (!match) {
    return undefined
  }

  const indent = (match[1] ?? '').length
  const marker = match[2] ?? match[4] ?? ''
  const ordered = match[3] !== undefined
  const length = (match[2] ?? `${match[3] ?? ''}${match[4] ?? ''}`).length
  const spaces = (match[5] ?? '').length
  const gap = spaces >= 1 && spaces <= 4 ? spaces : 1
  const offset = indent + length + gap

  return {
    indent,
    marker,
    number: Number(match[3] ?? 0),
    offset,
    ordered,
    rest: line.slice(offset),
  }
}

function cells(line: string): string[] {
  const trimmed = line
    .trim()
    .replace(/^\|/, '')
    .replace(/(?<!\\)\|$/, '')

  return trimmed.split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, '|'))
}

function tableAt(lines: string[], index: number): boolean {
  const head = lines[index] ?? ''
  const next = lines[index + 1] ?? ''

  return (
    head.includes('|') &&
    divider.test(next) &&
    next.includes('-') &&
    cells(head).length === cells(next).length
  )
}

function interrupts(line: string): boolean {
  const start = itemStart(line)

  return (
    fence.test(line) ||
    heading.test(line) ||
    rule.test(line) ||
    quote.test(line) ||
    (start !== undefined && start.rest.trim() !== '' && (!start.ordered || start.number === 1))
  )
}

function alignmentOf(cell: string): Alignment | null {
  const start = cell.startsWith(':')
  const end = cell.endsWith(':')

  if (start && end) {
    return 'center'
  }

  if (end) {
    return 'end'
  }

  return start ? 'start' : null
}

function readList(lines: string[], from: number): { block: Block; next: number } {
  const first = itemStart(lines[from] ?? '')
  const items: ListItem[] = []
  let index = from
  let loose = false

  while (first && index < lines.length) {
    const head = itemStart(lines[index] ?? '')

    if (!head || head.ordered !== first.ordered || head.marker !== first.marker) {
      break
    }

    const content = [head.rest]
    let gap = 0

    index += 1

    while (index < lines.length) {
      const line = lines[index] ?? ''

      if (blank(line)) {
        gap += 1
        index += 1
        continue
      }

      const inner = indentation(line)
      const nested = itemStart(line) !== undefined && inner >= head.indent + 2

      if (inner >= head.offset || nested) {
        content.push(...Array<string>(gap).fill(''), line.slice(Math.min(inner, head.offset)))
        gap = 0
        index += 1
      } else if (gap === 0 && !interrupts(line) && itemStart(line) === undefined) {
        content.push(line.trimStart())
        index += 1
      } else {
        break
      }
    }

    const sibling = itemStart(lines[index] ?? '')
    const continues =
      sibling !== undefined && sibling.ordered === first.ordered && sibling.marker === first.marker

    if (
      content.some((line, at) => line === '' && at > 0 && at < content.length - 1) ||
      (gap > 0 && continues)
    ) {
      loose = true
    }

    const children = parseBlocks(content.join('\n'))
    const lead = children[0]
    const task = lead?.type === 'paragraph' ? /^\[([ xX])\][ \t]+/.exec(lead.text) : null
    let checked: boolean | null = null

    if (task && lead?.type === 'paragraph') {
      checked = task[1] !== ' '
      children[0] = { type: 'paragraph', text: lead.text.slice(task[0].length) }
    }

    items.push({ checked, children })

    if (!continues) {
      break
    }
  }

  return {
    block: {
      type: 'list',
      ordered: first?.ordered ?? false,
      start: first?.number ?? 1,
      loose,
      items,
    },
    next: index,
  }
}

/**
 * Reads the block Markdown of a text: headings, paragraphs, fenced code, quotes, lists with tasks,
 * tables, and rules. A fence that is not closed holds the rest of the text, as it does while code
 * is still arriving. The text of paragraphs, headings, and cells is kept as it is, for
 * `parseInline`.
 */
export function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const blocks: Block[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index] ?? ''
    const opening = fence.exec(line)
    const title = heading.exec(line)

    if (blank(line)) {
      index += 1
    } else if (opening) {
      const marker = opening[2] ?? '```'
      const indent = (opening[1] ?? '').length
      const body: string[] = []
      let closed = false

      index += 1

      while (index < lines.length) {
        const current = lines[index] ?? ''
        const closing = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(current)

        index += 1

        const closingFence = closing?.[1]

        if (
          closingFence !== undefined &&
          closingFence.startsWith(marker.charAt(0)) &&
          closingFence.length >= marker.length
        ) {
          closed = true
          break
        }

        body.push(current.replace(new RegExp(`^ {0,${String(indent)}}`), ''))
      }

      blocks.push({
        type: 'code',
        language: opening[3] === '' ? undefined : opening[3],
        value: body.join('\n'),
        closed,
      })
    } else if (title) {
      blocks.push({
        type: 'heading',
        level: (title[1] ?? '#').length as 1 | 2 | 3 | 4 | 5 | 6,
        text: title[2] ?? '',
      })
      index += 1
    } else if (rule.test(line)) {
      blocks.push({ type: 'rule' })
      index += 1
    } else if (quote.test(line)) {
      const body: string[] = []

      while (index < lines.length && quote.test(lines[index] ?? '')) {
        body.push((lines[index] ?? '').replace(/^ {0,3}> ?/, ''))
        index += 1
      }

      blocks.push({ type: 'quote', children: parseBlocks(body.join('\n')) })
    } else if (itemStart(line)) {
      const { block, next } = readList(lines, index)

      blocks.push(block)
      index = next
    } else if (tableAt(lines, index)) {
      const align = cells(lines[index + 1] ?? '').map(alignmentOf)
      const rows: string[][] = []

      index += 2

      while (
        index < lines.length &&
        !blank(lines[index] ?? '') &&
        (lines[index] ?? '').includes('|')
      ) {
        const row = cells(lines[index] ?? '')

        rows.push(align.map((_, at) => row[at] ?? ''))
        index += 1
      }

      blocks.push({ type: 'table', align, header: cells(line), rows })
    } else {
      const body = [line.trimStart()]

      index += 1

      while (
        index < lines.length &&
        !blank(lines[index] ?? '') &&
        !interrupts(lines[index] ?? '') &&
        !tableAt(lines, index)
      ) {
        body.push((lines[index] ?? '').trimStart())
        index += 1
      }

      blocks.push({ type: 'paragraph', text: body.join('\n').trimEnd() })
    }
  }

  return blocks
}
