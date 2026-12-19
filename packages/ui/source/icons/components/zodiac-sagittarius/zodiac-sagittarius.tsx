import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-sagittarius/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20L20 4' }],
  ['path', { d: 'M13 4h7v7' }],
  ['path', { d: 'M7 11l6 6' }],
]

/**
 * The archer, sign of the zodiac.
 */
export const ZodiacSagittarius = createAnimatedIcon({
  name: 'ZodiacSagittarius',
  iconNode,
  ...ownMotion,
})
