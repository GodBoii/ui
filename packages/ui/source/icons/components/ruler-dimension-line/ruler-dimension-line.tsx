import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ruler-dimension-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 15v6M21 15v6' }],
  ['path', { d: 'M3 18h18' }],
  ['path', { d: 'M7 3v3M11 3v4M15 3v3' }],
  ['rect', { x: 3, y: 3, width: 18, height: 8, rx: 1 }],
]

/**
 * A dimension line.
 */
export const RulerDimensionLine = createAnimatedIcon({
  name: 'RulerDimensionLine',
  iconNode,
  ...ownMotion,
})
