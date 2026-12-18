import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/creative-commons/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M10.5 10a2.5 2.5 0 1 0 0 4' }],
  ['path', { d: 'M16 10a2.5 2.5 0 1 0 0 4' }],
]

/**
 * Creative Commons.
 */
export const CreativeCommons = createAnimatedIcon({
  name: 'CreativeCommons',
  iconNode,
  ...ownMotion,
})
