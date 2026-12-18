import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/drill/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5h12a3 3 0 0 1 0 6H3z' }],
  ['path', { d: 'M18 8h4' }],
  ['path', { d: 'M7 11l-1 9h4l1-9' }],
  ['path', { d: 'M10 15h3' }],
]

/**
 * A drill.
 */
export const Drill = createAnimatedIcon({ name: 'Drill', iconNode, ...ownMotion })
