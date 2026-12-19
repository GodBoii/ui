import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-cycling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 15, cy: 4, r: 2 }],
  ['circle', { cx: 5.5, cy: 17.5, r: 3.5 }],
  ['circle', { cx: 18.5, cy: 17.5, r: 3.5 }],
  ['path', { d: 'M14 8l-4 4 4 3v5' }],
  ['path', { d: 'M14 8l3 3h3' }],
]

/**
 * A person on a bike.
 */
export const PersonCycling = createAnimatedIcon({ name: 'PersonCycling', iconNode, ...ownMotion })
