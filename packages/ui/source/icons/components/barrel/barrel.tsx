import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/barrel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3h10c1.5 3 2 6 2 9s-.5 6-2 9H7c-1.5-3-2-6-2-9s.5-6 2-9z' }],
  ['path', { d: 'M5.5 8h13' }],
  ['path', { d: 'M5.5 16h13' }],
]

/**
 * A barrel.
 */
export const Barrel = createAnimatedIcon({ name: 'Barrel', iconNode, ...ownMotion })
