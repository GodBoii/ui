import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-cancer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 10, r: 2.5 }],
  ['circle', { cx: 17, cy: 14, r: 2.5 }],
  ['path', { d: 'M4.5 10C5 6.5 8 5 12 5s7 1 8.5 3.5' }],
  ['path', { d: 'M19.5 14c-.5 3.5-3.5 5-7.5 5s-7-1-8.5-3.5' }],
]

/**
 * The crab, sign of the zodiac.
 */
export const ZodiacCancer = createAnimatedIcon({ name: 'ZodiacCancer', iconNode, ...ownMotion })
