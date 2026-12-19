import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/id-card-lanyard/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 9, width: 14, height: 13, rx: 2 }],
  ['path', { d: 'M9 9V3h6v6' }],
  ['path', { d: 'M8.5 19a3.5 3.5 0 0 1 7 0' }],
  ['circle', { cx: 12, cy: 14, r: 2 }],
]

/**
 * An ID card on a lanyard.
 */
export const IdCardLanyard = createAnimatedIcon({ name: 'IdCardLanyard', iconNode, ...ownMotion })
