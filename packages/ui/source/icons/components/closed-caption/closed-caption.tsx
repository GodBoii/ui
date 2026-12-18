import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/closed-caption/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M10 10a2 2 0 1 0 0 4' }],
  ['path', { d: 'M17 10a2 2 0 1 0 0 4' }],
]

/**
 * Closed captions.
 */
export const ClosedCaption = createAnimatedIcon({ name: 'ClosedCaption', iconNode, ...ownMotion })
