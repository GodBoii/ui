import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/balcony/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 11V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6' }],
  ['path', { d: 'M12 3v8' }],
  ['path', { d: 'M3 11h18' }],
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M5 11v10M9 11v10M15 11v10M19 11v10' }],
]

/**
 * A balcony.
 */
export const Balcony = createAnimatedIcon({ name: 'Balcony', iconNode, ...ownMotion })
