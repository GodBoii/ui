export type AnsiColor = 'red' | 'green' | 'yellow' | 'blue' | 'magenta' | 'cyan' | 'white' | 'black'

export interface AnsiStyle {
  color?: AnsiColor | undefined
  bold?: boolean | undefined
  dim?: boolean | undefined
  underline?: boolean | undefined
}

export interface AnsiSegment {
  text: string
  style: AnsiStyle
}

const colors: readonly AnsiColor[] = [
  'black',
  'red',
  'green',
  'yellow',
  'blue',
  'magenta',
  'cyan',
  'white',
]

const escape = String.fromCharCode(27)
const sequence = new RegExp(`${escape}\\[([0-9;?]*)([A-Za-z])`, 'g')
const other = new RegExp(`${escape}[^[]|${escape}$`, 'g')

function apply(style: AnsiStyle, codes: readonly number[]): AnsiStyle {
  let next: AnsiStyle = { ...style }

  for (const code of codes) {
    if (code === 0) {
      next = {}
    } else if (code === 1) {
      next.bold = true
    } else if (code === 2) {
      next.dim = true
    } else if (code === 4) {
      next.underline = true
    } else if (code === 22) {
      next.bold = false
      next.dim = false
    } else if (code === 24) {
      next.underline = false
    } else if (code >= 30 && code <= 37) {
      next.color = colors[code - 30]
    } else if (code >= 90 && code <= 97) {
      next.color = colors[code - 90]
    } else if (code === 39) {
      next.color = undefined
    }
  }

  return next
}

/**
 * Splits terminal output into lines of styled pieces. It reads the colors, bold, dim, and
 * underline of the SGR sequences, which go on from one line to the next until they are reset, keeps what a progress line writes last after a carriage return,
 * and drops every other control sequence, such as moving the cursor.
 */
export function parseAnsi(output: string): AnsiSegment[][] {
  let style: AnsiStyle = {}

  return output
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => {
      const visible = line.split('\r').at(-1) ?? ''
      const segments: AnsiSegment[] = []
      let last = 0

      for (const match of visible.matchAll(sequence)) {
        const before = visible.slice(last, match.index).replace(other, '')

        if (before !== '') {
          segments.push({ text: before, style })
        }

        if (match[2] === 'm') {
          const codes = (match[1] ?? '').split(';').map((code) => Number(code === '' ? 0 : code))

          style = apply(style, codes)
        }

        last = match.index + match[0].length
      }

      const rest = visible.slice(last).replace(other, '')

      if (rest !== '' || segments.length === 0) {
        segments.push({ text: rest, style })
      }

      return segments
    })
}

/** The output as plain text, without any control sequence. */
export function stripAnsi(output: string): string {
  return parseAnsi(output)
    .map((line) => line.map((segment) => segment.text).join(''))
    .join('\n')
}
