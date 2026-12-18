import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-ophiuchus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0' }],
  ['path', { d: 'M7 21v-6a5 5 0 0 1 10 0v6' }],
]

/**
 * The serpent bearer, sometimes counted as a sign of the zodiac.
 */
export const ZodiacOphiuchus = createAnimatedIcon({
  name: 'ZodiacOphiuchus',
  iconNode,
  ...ownMotion,
})
