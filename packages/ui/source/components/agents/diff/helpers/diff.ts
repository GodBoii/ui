export type DiffKind = 'added' | 'removed' | 'context' | 'hunk'

export interface DiffLine {
  kind: DiffKind
  text: string
}

const limit = 4_000_000

/**
 * The lines that change between two texts, found as the longest run of lines they share. Past a
 * size where that would be slow, every old line is shown as removed and every new one as added.
 */
export function diffLines(before: string, after: string): DiffLine[] {
  const a = before === '' ? [] : before.split('\n')
  const b = after === '' ? [] : after.split('\n')
  let start = 0

  while (start < a.length && start < b.length && a[start] === b[start]) {
    start += 1
  }

  let endA = a.length
  let endB = b.length

  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA -= 1
    endB -= 1
  }

  const middleA = a.slice(start, endA)
  const middleB = b.slice(start, endB)
  const head = a.slice(0, start).map((text): DiffLine => ({ kind: 'context', text }))
  const tail = a.slice(endA).map((text): DiffLine => ({ kind: 'context', text }))
  const rows = middleA.length + 1
  const columns = middleB.length + 1

  if (rows * columns > limit) {
    return [
      ...head,
      ...middleA.map((text): DiffLine => ({ kind: 'removed', text })),
      ...middleB.map((text): DiffLine => ({ kind: 'added', text })),
      ...tail,
    ]
  }

  const table = new Uint32Array(rows * columns)

  for (let i = middleA.length - 1; i >= 0; i -= 1) {
    for (let j = middleB.length - 1; j >= 0; j -= 1) {
      table[i * columns + j] =
        middleA[i] === middleB[j]
          ? (table[(i + 1) * columns + j + 1] ?? 0) + 1
          : Math.max(table[(i + 1) * columns + j] ?? 0, table[i * columns + j + 1] ?? 0)
    }
  }

  const middle: DiffLine[] = []
  let i = 0
  let j = 0

  while (i < middleA.length || j < middleB.length) {
    const left = middleA[i]
    const right = middleB[j]

    if (left !== undefined && left === right) {
      middle.push({ kind: 'context', text: left })
      i += 1
      j += 1
    } else if (
      right === undefined ||
      (left !== undefined &&
        (table[(i + 1) * columns + j] ?? 0) >= (table[i * columns + j + 1] ?? 0))
    ) {
      middle.push({ kind: 'removed', text: left ?? '' })
      i += 1
    } else {
      middle.push({ kind: 'added', text: right })
      j += 1
    }
  }

  return [...head, ...middle, ...tail]
}

/** The lines of a unified diff: what changed, and the context around it. File headers are left out. */
export function parsePatch(patch: string): DiffLine[] {
  const lines: DiffLine[] = []
  let body = false

  for (const line of patch.replace(/\r\n/g, '\n').split('\n')) {
    if (line.startsWith('@@')) {
      body = true
      lines.push({ kind: 'hunk', text: line })
    } else if (
      !body &&
      /^(diff |index |--- |\+\+\+ |new file|deleted file|similarity|rename )/.test(line)
    ) {
      continue
    } else if (line.startsWith('+')) {
      body = true
      lines.push({ kind: 'added', text: line.slice(1) })
    } else if (line.startsWith('-')) {
      body = true
      lines.push({ kind: 'removed', text: line.slice(1) })
    } else if (line.startsWith(' ')) {
      body = true
      lines.push({ kind: 'context', text: line.slice(1) })
    }
  }

  return lines
}

/**
 * Keeps the changes and the `context` unchanged lines around each, and puts a `hunk` line where a
 * longer run of unchanged lines was left out.
 */
export function collapse(lines: readonly DiffLine[], context: number): DiffLine[] {
  const keep = lines.map((line) => line.kind !== 'context')
  const near = keep.map((_, index) => {
    for (
      let at = Math.max(0, index - context);
      at <= Math.min(lines.length - 1, index + context);
      at += 1
    ) {
      if (keep[at]) {
        return true
      }
    }

    return false
  })
  const result: DiffLine[] = []

  lines.forEach((line, index) => {
    if (near[index]) {
      result.push(line)
    } else if (result.at(-1)?.kind !== 'hunk') {
      result.push({ kind: 'hunk', text: '' })
    }
  })

  return result
}

export function count(lines: readonly DiffLine[]): { added: number; removed: number } {
  return {
    added: lines.filter((line) => line.kind === 'added').length,
    removed: lines.filter((line) => line.kind === 'removed').length,
  }
}
