import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/orbit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['circle', { cx: 19, cy: 6, r: 2 }],
  ['path', { d: 'M20 12a8 8 0 0 1-16 0' }],
  ['path', { d: 'M4 12a8 8 0 0 1 14.5-4.5' }],
]

/**
 * An orbit.
 */
export const Orbit = createAnimatedIcon({ name: 'Orbit', iconNode, ...ownMotion })
