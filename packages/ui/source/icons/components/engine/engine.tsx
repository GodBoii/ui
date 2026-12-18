import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/engine/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9h4V6h6l2 3h2v3h2v-2h2v8h-2v-2h-2v3h-3l-2 2H8v-2H4z' }],
  ['path', { d: 'M4 11H2v4h2' }],
]

/**
 * An engine.
 */
export const Engine = createAnimatedIcon({ name: 'Engine', iconNode, ...ownMotion })
