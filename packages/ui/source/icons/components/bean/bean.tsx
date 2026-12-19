import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bean/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 4c-5 0-7 6-6 11s7 6 10 3c2-2 1-4 3-6s4-4 2-6-5-2-9-2z' }],
  ['path', { d: 'M8 15c2 0 3-1 4-2' }],
]

/**
 * A bean.
 */
export const Bean = createAnimatedIcon({ name: 'Bean', iconNode, ...ownMotion })
