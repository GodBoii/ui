import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scale-3d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 7v12h12' }],
  ['path', { d: 'M5 19l7-7' }],
  ['rect', { x: 14, y: 3, width: 7, height: 7, rx: 1 }],
  ['circle', { cx: 5, cy: 5, r: 2 }],
]

/**
 * Scales in three dimensions.
 */
export const Scale3d = createAnimatedIcon({ name: 'Scale3d', iconNode, ...ownMotion })
