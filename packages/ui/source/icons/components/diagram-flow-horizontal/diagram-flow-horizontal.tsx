import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diagram-flow-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 9, width: 6, height: 6, rx: 1 }],
  ['rect', { x: 16, y: 9, width: 6, height: 6, rx: 1 }],
  ['path', { d: 'M8 12h8' }],
  ['path', { d: 'M13 9l3 3-3 3' }],
]

/**
 * A flow from left to right.
 */
export const DiagramFlowHorizontal = createAnimatedIcon({
  name: 'DiagramFlowHorizontal',
  iconNode,
  ...ownMotion,
})
