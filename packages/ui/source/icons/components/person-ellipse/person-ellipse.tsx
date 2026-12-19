import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-ellipse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 3.5, r: 1.5 }],
  ['path', { d: 'M12 7v5' }],
  ['path', { d: 'M8 10.5l4-3 4 3' }],
  ['path', { d: 'M10 18l2-6 2 6' }],
  ['path', { d: 'M7 16c-3 .6-5 1.8-5 3 0 1.7 4.5 3 10 3s10-1.3 10-3c0-1.2-2-2.4-5-3' }],
]

/**
 * A person on a spot.
 */
export const PersonEllipse = createAnimatedIcon({ name: 'PersonEllipse', iconNode, ...ownMotion })
