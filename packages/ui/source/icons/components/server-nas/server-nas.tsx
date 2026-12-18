import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/server-nas/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 9h18M3 15h18' }],
  ['path', { d: 'M7 6h.01M7 12h.01M7 18h.01' }],
]

/**
 * A network storage server.
 */
export const ServerNas = createAnimatedIcon({ name: 'ServerNas', iconNode, ...ownMotion })
