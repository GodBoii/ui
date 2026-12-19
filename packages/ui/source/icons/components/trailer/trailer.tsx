import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trailer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 16, height: 10, rx: 1 }],
  ['path', { d: 'M18 13h4' }],
  ['circle', { cx: 8, cy: 18, r: 2 }],
  ['circle', { cx: 13, cy: 18, r: 2 }],
]

/**
 * A trailer.
 */
export const Trailer = createAnimatedIcon({ name: 'Trailer', iconNode, ...ownMotion })
