import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/club/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 7, r: 3.5 }],
  ['circle', { cx: 7.5, cy: 13.5, r: 3.5 }],
  ['circle', { cx: 16.5, cy: 13.5, r: 3.5 }],
  ['path', { d: 'M12 12v9' }],
  ['path', { d: 'M9 21h6' }],
]

/**
 * A club, as on a card.
 */
export const Club = createAnimatedIcon({ name: 'Club', iconNode, ...ownMotion })
