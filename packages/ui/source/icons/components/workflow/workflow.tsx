import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/workflow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 7, rx: 1 }],
  ['rect', { x: 14, y: 14, width: 7, height: 7, rx: 1 }],
  ['path', { d: 'M6.5 10v4a3 3 0 0 0 3 3H14' }],
]

/**
 * A workflow.
 */
export const Workflow = createAnimatedIcon({ name: 'Workflow', iconNode, ...ownMotion })
