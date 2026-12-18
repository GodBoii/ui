import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-house/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6z' }],
  ['path', { d: 'M8.5 15v-4L12 8l3.5 3v4z' }],
]

/**
 * A protected home.
 */
export const ShieldHouse = createAnimatedIcon({ name: 'ShieldHouse', iconNode, ...ownMotion })
