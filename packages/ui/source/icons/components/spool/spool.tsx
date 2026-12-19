import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/spool/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h12M6 21h12' }],
  ['path', { d: 'M8 3v18M16 3v18' }],
  ['path', { d: 'M8 8l8 3M8 13l8 3' }],
]

/**
 * A spool of thread.
 */
export const Spool = createAnimatedIcon({ name: 'Spool', iconNode, ...ownMotion })
