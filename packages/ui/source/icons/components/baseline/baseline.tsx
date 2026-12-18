import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/baseline/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20h16' }],
  ['path', { d: 'M6 16l6-12 6 12' }],
  ['path', { d: 'M8 12h8' }],
]

/**
 * Text on its baseline.
 */
export const Baseline = createAnimatedIcon({ name: 'Baseline', iconNode, ...ownMotion })
