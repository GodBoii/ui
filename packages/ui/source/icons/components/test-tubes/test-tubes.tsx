import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/test-tubes/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 3h6M14 3h6' }],
  ['path', { d: 'M5 3v14a2 2 0 0 0 4 0V3' }],
  ['path', { d: 'M15 3v14a2 2 0 0 0 4 0V3' }],
  ['path', { d: 'M5 11h4M15 11h4' }],
]

/**
 * Test tubes.
 */
export const TestTubes = createAnimatedIcon({ name: 'TestTubes', iconNode, ...ownMotion })
