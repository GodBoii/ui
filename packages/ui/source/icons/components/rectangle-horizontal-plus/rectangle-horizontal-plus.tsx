import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rectangle-horizontal-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18.5 15.1L18.5 19.9' }],
  ['path', { d: 'M16.1 17.5L20.9 17.5' }],
  ['path', { d: 'M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4' }],
]

/**
 * Adds a frame.
 */
export const RectangleHorizontalPlus = createAnimatedIcon({
  name: 'RectangleHorizontalPlus',
  iconNode,
  ...ownMotion,
})
