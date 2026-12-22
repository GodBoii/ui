import { afterEach, describe, expect, it } from 'vitest'

import { readMotion } from '../../../../source/components/internal/helpers/read-motion.js'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('readMotion', () => {
  it('reads a duration and an easing from the motion tokens', () => {
    const element = document.createElement('div')
    element.style.setProperty('--duration', '360ms')
    element.style.setProperty('--easing', ' cubic-bezier(0.2, 0, 0, 1) ')
    document.body.append(element)

    expect(readMotion(element, '--duration', '--easing')).toEqual({
      duration: 360,
      easing: 'cubic-bezier(0.2, 0, 0, 1)',
    })
  })

  it('falls back to zero and ease when the tokens are missing', () => {
    const element = document.createElement('div')
    document.body.append(element)

    expect(readMotion(element, '--missing-duration', '--missing-easing')).toEqual({
      duration: 0,
      easing: 'ease',
    })
  })
})
