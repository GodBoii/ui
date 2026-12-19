import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spray-can/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 8, width: 8, height: 13, rx: 2 }],
  ['path', { d: 'M9 8V5h4v3' }],
  ['path', { d: 'M13 5h2' }],
  ['path', { d: 'M18 3h.01M20 5h.01M18 7h.01' }],
]

/**
 * A spray can.
 */
export const SprayCan = createAnimatedIcon({ name: 'SprayCan', iconNode, ...ownMotion })
