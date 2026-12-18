import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-capricorn/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 5c2 0 3 2 3 5v9' }],
  ['path', { d: 'M7 10c0-5 7-5 7 0v7a3 3 0 1 0 3-3' }],
  ['path', { d: 'M17 14c2 0 3-1 3-3' }],
]

/**
 * The goat, sign of the zodiac.
 */
export const ZodiacCapricorn = createAnimatedIcon({
  name: 'ZodiacCapricorn',
  iconNode,
  ...ownMotion,
})
