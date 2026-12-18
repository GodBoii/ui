import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/baggage-claim/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 18h17a2 2 0 0 0 2-2' }],
  ['path', { d: 'M5 3h2v15' }],
  ['path', { d: 'M13 7V5' }],
  ['rect', { x: 10, y: 7, width: 7, height: 8, rx: 1 }],
]

/**
 * A baggage belt.
 */
export const BaggageClaim = createAnimatedIcon({ name: 'BaggageClaim', iconNode, ...ownMotion })
