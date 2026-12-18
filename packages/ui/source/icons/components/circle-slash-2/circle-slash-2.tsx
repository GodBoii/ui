import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-slash-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M21 3L3 21' }],
]

/**
 * A circle struck through.
 */
export const CircleSlash2 = createAnimatedIcon({ name: 'CircleSlash2', iconNode, ...ownMotion })
