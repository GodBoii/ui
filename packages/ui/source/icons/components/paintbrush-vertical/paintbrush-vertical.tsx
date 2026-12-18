import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/paintbrush-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3h4v8h3a1 1 0 0 1 1 1v3H6v-3a1 1 0 0 1 1-1h3z' }],
  ['path', { d: 'M7 15c0 4 2 6 5 6s5-2 5-6' }],
]

/**
 * A paintbrush.
 */
export const PaintbrushVertical = createAnimatedIcon({
  name: 'PaintbrushVertical',
  iconNode,
  ...ownMotion,
})
