import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/speech/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8, cy: 8, r: 4 }],
  ['path', { d: 'M2 21a6 6 0 0 1 12 0' }],
  ['path', { d: 'M17 5a4 4 0 0 1 0 6' }],
  ['path', { d: 'M20 3a7 7 0 0 1 0 10' }],
]

/**
 * Speech.
 */
export const Speech = createAnimatedIcon({ name: 'Speech', iconNode, ...ownMotion })
