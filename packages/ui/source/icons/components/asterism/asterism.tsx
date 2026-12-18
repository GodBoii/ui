import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/asterism/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v6M9.5 4.5l5 3M14.5 4.5l-5 3' }],
  ['path', { d: 'M7 13v6M4.5 14.5l5 3M9.5 14.5l-5 3' }],
  ['path', { d: 'M17 13v6M14.5 14.5l5 3M19.5 14.5l-5 3' }],
]

/**
 * Three stars of a section break.
 */
export const Asterism = createAnimatedIcon({ name: 'Asterism', iconNode, ...ownMotion })
