import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/car-taxi-front/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 2h4v4' }],
  ['path', { d: 'M3 15v-3l2-6h14l2 6v3' }],
  ['path', { d: 'M7 15h.01M17 15h.01' }],
  ['path', { d: 'M5 18v3M19 18v3' }],
  ['rect', { x: 3, y: 12, width: 18, height: 6, rx: 2 }],
]

/**
 * The front of a taxi.
 */
export const CarTaxiFront = createAnimatedIcon({ name: 'CarTaxiFront', iconNode, ...ownMotion })
