import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/summary/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5h18' }],
  ['path', { d: 'M3 10h12' }],
  ['path', { d: 'M3 15h12' }],
  ['path', { d: 'M3 20h7' }],
  ['path', { d: 'M18 13l3 3-3 3' }],
]

/**
 * A summary.
 */
export const Summary = createAnimatedIcon({ name: 'Summary', iconNode, ...ownMotion })
