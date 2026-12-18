import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/towel-rack/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5h18' }],
  ['path', { d: 'M6 5v14h12V5' }],
  ['path', { d: 'M6 14h12' }],
]

/**
 * A towel rack.
 */
export const TowelRack = createAnimatedIcon({ name: 'TowelRack', iconNode, ...ownMotion })
