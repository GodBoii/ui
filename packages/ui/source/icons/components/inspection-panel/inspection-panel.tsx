import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/inspection-panel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M7 7h.01M17 7h.01M7 17h.01M17 17h.01' }],
]

/**
 * An inspection panel.
 */
export const InspectionPanel = createAnimatedIcon({
  name: 'InspectionPanel',
  iconNode,
  ...ownMotion,
})
