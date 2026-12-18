import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cake-slice/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 13l18-7v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M3 16h18' }],
  ['path', { d: 'M15 4l1-2' }],
]

/**
 * A slice of cake.
 */
export const CakeSlice = createAnimatedIcon({ name: 'CakeSlice', iconNode, ...ownMotion })
