import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plant-pot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 14h12l-1.5 7h-9z' }],
  ['path', { d: 'M12 14V8' }],
  ['path', { d: 'M12 10c0-3 2-5 6-5 0 3-2 5-6 5z' }],
  ['path', { d: 'M12 8c0-2-2-4-5-4 0 2 2 4 5 4z' }],
]

/**
 * A potted plant.
 */
export const PlantPot = createAnimatedIcon({ name: 'PlantPot', iconNode, ...ownMotion })
