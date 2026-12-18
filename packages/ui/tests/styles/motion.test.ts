import { describe, expect, it } from 'vitest'

import { springResize } from '../../source/styles/motion.js'

describe('springResize', () => {
  it('is critically damped, so a size reaches its end without bouncing', () => {
    expect(springResize.damping).toBeGreaterThanOrEqual(2 * Math.sqrt(springResize.stiffness))
  })
})
