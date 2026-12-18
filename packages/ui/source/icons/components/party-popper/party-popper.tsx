import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/party-popper/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21l4-12 8 8z' }],
  ['path', { d: 'M14 4l1 2M18 5l-1 2M20 9l-2 1M16 12c1-2 3-3 5-3' }],
]

/**
 * A party popper.
 */
export const PartyPopper = createAnimatedIcon({ name: 'PartyPopper', iconNode, ...ownMotion })
