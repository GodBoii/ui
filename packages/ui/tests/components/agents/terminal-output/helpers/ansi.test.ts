import { describe, expect, it } from 'vitest'

import {
  parseAnsi,
  stripAnsi,
} from '../../../../../source/components/agents/terminal-output/helpers/ansi.js'

const esc = String.fromCharCode(27)

describe('parseAnsi', () => {
  it('keeps plain text as it is, a line at a time', () => {
    expect(parseAnsi('one\ntwo')).toEqual([
      [{ text: 'one', style: {} }],
      [{ text: 'two', style: {} }],
    ])
  })

  it('reads colors, bold, dim, and underline, and where they end', () => {
    const [line] = parseAnsi(`${esc}[1;31mfail${esc}[0m ok ${esc}[4;2mx${esc}[24m${esc}[22my`)

    expect(line).toEqual([
      { text: 'fail', style: { bold: true, color: 'red' } },
      { text: ' ok ', style: {} },
      { text: 'x', style: { dim: true, underline: true } },
      { text: 'y', style: { bold: false, dim: false, underline: false } },
    ])
  })

  it('reads the bright colors as their colors, and resets the color with 39', () => {
    const [line] = parseAnsi(`${esc}[92mok${esc}[39m done`)

    expect(line).toEqual([
      { text: 'ok', style: { color: 'green' } },
      { text: ' done', style: { color: undefined } },
    ])
  })

  it('goes on with a style from one line to the next until it is reset', () => {
    expect(parseAnsi(`${esc}[32mgreen\nstill${esc}[0m\nplain`)).toEqual([
      [{ text: 'green', style: { color: 'green' } }],
      [{ text: 'still', style: { color: 'green' } }],
      [{ text: 'plain', style: {} }],
    ])
  })

  it('keeps only what a progress line wrote last', () => {
    expect(stripAnsi('10%\r50%\r100%')).toBe('100%')
  })

  it('drops the sequences that move the cursor or clear the line', () => {
    expect(stripAnsi(`${esc}[2K${esc}[1Ahello${esc}[?25l`)).toBe('hello')
  })

  it('reads Windows line breaks', () => {
    expect(stripAnsi('a\r\nb')).toBe('a\nb')
  })
})
