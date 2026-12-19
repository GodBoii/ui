import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plug-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 9h12v3a6 6 0 0 1-12 0z' }],
  ['path', { d: 'M9 3v6M15 3v6' }],
  ['path', { d: 'M12 18v4' }],
]

/**
 * A plug.
 */
export const Plug2 = createAnimatedIcon({ name: 'Plug2', iconNode, ...ownMotion })
