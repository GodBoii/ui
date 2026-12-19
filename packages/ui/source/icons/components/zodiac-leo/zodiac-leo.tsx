import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-leo/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 15, r: 3 }],
  ['path', { d: 'M10 15V9a5 5 0 0 1 10 0c0 4-3 6-3 9a2 2 0 0 0 3 1.7' }],
]

/**
 * The lion, sign of the zodiac.
 */
export const ZodiacLeo = createAnimatedIcon({ name: 'ZodiacLeo', iconNode, ...ownMotion })
