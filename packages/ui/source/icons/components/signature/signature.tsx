import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/signature/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17c3-6 5-11 7-11 2 0-4 10 0 10 2 0 3-4 4-4s1 3 3 3' }],
  ['path', { d: 'M3 21h18' }],
]

/**
 * A signature.
 */
export const Signature = createAnimatedIcon({ name: 'Signature', iconNode, ...ownMotion })
