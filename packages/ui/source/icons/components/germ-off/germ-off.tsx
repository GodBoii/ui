import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/germ-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 5 }],
  ['path', { d: 'M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9' }],
  ['path', { d: 'M10.5 11h.01M13 13.5h.01' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * No germs.
 */
export const GermOff = createAnimatedIcon({ name: 'GermOff', iconNode, ...ownMotion })
