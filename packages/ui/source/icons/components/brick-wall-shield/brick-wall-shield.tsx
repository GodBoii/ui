import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brick-wall-shield/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M9 4v6M15 4v6' }],
  ['path', { d: 'M3 15h9' }],
  ['path', { d: 'M18 13l3 1v3c0 2-1.5 3.5-3 4-1.5-.5-3-2-3-4v-3z' }],
]

/**
 * A protected wall.
 */
export const BrickWallShield = createAnimatedIcon({
  name: 'BrickWallShield',
  iconNode,
  ...ownMotion,
})
