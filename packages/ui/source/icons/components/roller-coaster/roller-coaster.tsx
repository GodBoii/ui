import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/roller-coaster/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 20c4-10 8-10 10-3s6-12 10-12' }],
  ['path', { d: 'M6 20v-7M12 20v-4M18 20V9' }],
  ['path', { d: 'M2 20h20' }],
]

/**
 * A roller coaster.
 */
export const RollerCoaster = createAnimatedIcon({ name: 'RollerCoaster', iconNode, ...ownMotion })
