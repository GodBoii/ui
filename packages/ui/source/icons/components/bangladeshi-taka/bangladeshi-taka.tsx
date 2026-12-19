import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bangladeshi-taka/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 3 2v11a3 3 0 0 0 6 0v-1' }],
  ['path', { d: 'M4 10h8' }],
  ['path', { d: 'M18 13a4 4 0 0 1-4 4' }],
]

/**
 * The Bangladeshi taka.
 */
export const BangladeshiTaka = createAnimatedIcon({
  name: 'BangladeshiTaka',
  iconNode,
  ...ownMotion,
})
