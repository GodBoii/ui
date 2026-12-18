import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shredder/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 10V3h9l3 3v4' }],
  ['path', { d: 'M7 15v6M11 15v4M15 15v6M19 15v3' }],
  ['rect', { x: 3, y: 10, width: 18, height: 5, rx: 1 }],
]

/**
 * A shredder.
 */
export const Shredder = createAnimatedIcon({ name: 'Shredder', iconNode, ...ownMotion })
