import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bowl-chopsticks/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h18a9 9 0 0 1-18 0z' }],
  ['path', { d: 'M9 9l5-7' }],
  ['path', { d: 'M13 9l6-6' }],
]

/**
 * A bowl with chopsticks.
 */
export const BowlChopsticks = createAnimatedIcon({ name: 'BowlChopsticks', iconNode, ...ownMotion })
