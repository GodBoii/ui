import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diagram-sankey/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5h4c5 0 5 6 10 6h4' }],
  ['path', { d: 'M3 9h4c4 0 6 6 10 6h4' }],
  ['path', { d: 'M3 19h18' }],
  ['path', { d: 'M3 15h7c4 0 5 4 11 4' }],
]

/**
 * A flow diagram of amounts.
 */
export const DiagramSankey = createAnimatedIcon({ name: 'DiagramSankey', iconNode, ...ownMotion })
