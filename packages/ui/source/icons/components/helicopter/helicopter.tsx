import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/helicopter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 3h18' }],
  ['path', { d: 'M12 3v4' }],
  ['path', { d: 'M4 12a5 5 0 0 1 5-5h4a5 5 0 0 1 0 10H9a5 5 0 0 1-5-5z' }],
  ['path', { d: 'M17 12h5' }],
  ['path', { d: 'M8 17l-1 4M14 17l1 4M5 21h12' }],
]

/**
 * A helicopter.
 */
export const Helicopter = createAnimatedIcon({ name: 'Helicopter', iconNode, ...ownMotion })
