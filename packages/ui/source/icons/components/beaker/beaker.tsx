import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/beaker/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h13' }],
  ['path', { d: 'M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3' }],
  ['path', { d: 'M6 13h12' }],
]

/**
 * A beaker.
 */
export const Beaker = createAnimatedIcon({ name: 'Beaker', iconNode, ...ownMotion })
