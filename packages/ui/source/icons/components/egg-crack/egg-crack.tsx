import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/egg-crack/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11z' }],
  ['path', { d: 'M8 11l2 2 2-2 2 2 2-2' }],
]

/**
 * A cracked egg.
 */
export const EggCrack = createAnimatedIcon({ name: 'EggCrack', iconNode, ...ownMotion })
