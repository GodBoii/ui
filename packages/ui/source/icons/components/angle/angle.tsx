import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/angle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20h16' }],
  ['path', { d: 'M4 20L16 5' }],
  ['path', { d: 'M10 20a6 6 0 0 0-1.5-4' }],
]

/**
 * An angle.
 */
export const Angle = createAnimatedIcon({ name: 'Angle', iconNode, ...ownMotion })
