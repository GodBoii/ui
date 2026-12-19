import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/contact-round/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 2, width: 16, height: 20, rx: 2 }],
  ['circle', { cx: 12, cy: 10, r: 3 }],
  ['path', { d: 'M7.5 18a4.5 4.5 0 0 1 9 0' }],
  ['path', { d: 'M2 7h2M2 12h2M2 17h2' }],
]

/**
 * A contact card.
 */
export const ContactRound = createAnimatedIcon({ name: 'ContactRound', iconNode, ...ownMotion })
