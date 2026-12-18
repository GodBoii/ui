import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gavel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 5l5 5' }],
  ['path', { d: 'M11 8l5 5' }],
  ['path', { d: 'M9 10l7-7 5 5-7 7z' }],
  ['path', { d: 'M12 12l-8 8' }],
  ['path', { d: 'M3 21h8' }],
]

/**
 * A gavel.
 */
export const Gavel = createAnimatedIcon({ name: 'Gavel', iconNode, ...ownMotion })
