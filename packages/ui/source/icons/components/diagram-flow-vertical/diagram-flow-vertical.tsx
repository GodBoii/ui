import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diagram-flow-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 2, width: 6, height: 6, rx: 1 }],
  ['rect', { x: 9, y: 16, width: 6, height: 6, rx: 1 }],
  ['path', { d: 'M12 8v8' }],
  ['path', { d: 'M9 13l3 3 3-3' }],
]

/**
 * A flow from top to bottom.
 */
export const DiagramFlowVertical = createAnimatedIcon({
  name: 'DiagramFlowVertical',
  iconNode,
  ...ownMotion,
})
