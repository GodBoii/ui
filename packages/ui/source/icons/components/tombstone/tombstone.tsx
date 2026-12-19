import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tombstone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 21V9a6 6 0 0 1 12 0v12' }],
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M12 9v6M10 11h4' }],
]

/**
 * A tombstone.
 */
export const Tombstone = createAnimatedIcon({ name: 'Tombstone', iconNode, ...ownMotion })
