import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rectangle-horizontal-play/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 2 }],
  ['path', { d: 'M10 9l5 3-5 3z' }],
]

/**
 * A video in a frame.
 */
export const RectangleHorizontalPlay = createAnimatedIcon({
  name: 'RectangleHorizontalPlay',
  iconNode,
  ...ownMotion,
})
