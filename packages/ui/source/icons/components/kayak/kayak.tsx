import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/kayak/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 15c4-2 8-3 10-3s6 1 10 3c-4 2-8 3-10 3s-6-1-10-3z' }],
  ['path', { d: 'M4 6l16 12' }],
  ['path', { d: 'M3 4l2 3M19 17l2 3' }],
]

/**
 * A kayak.
 */
export const Kayak = createAnimatedIcon({ name: 'Kayak', iconNode, ...ownMotion })
