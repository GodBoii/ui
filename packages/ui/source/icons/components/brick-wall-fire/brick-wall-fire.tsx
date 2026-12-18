import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brick-wall-fire/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M9 4v6M15 4v6' }],
  ['path', { d: 'M3 15h9' }],
  ['path', { d: 'M18 21a3 3 0 0 1-3-3c0-2 2-3 3-5 1 2 3 3 3 5a3 3 0 0 1-3 3z' }],
]

/**
 * A firewall in flames.
 */
export const BrickWallFire = createAnimatedIcon({ name: 'BrickWallFire', iconNode, ...ownMotion })
