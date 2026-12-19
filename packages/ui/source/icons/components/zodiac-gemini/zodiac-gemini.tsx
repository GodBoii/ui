import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zodiac-gemini/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 4c4 1.5 8 1.5 12 0' }],
  ['path', { d: 'M6 20c4-1.5 8-1.5 12 0' }],
  ['path', { d: 'M9 5v14' }],
  ['path', { d: 'M15 5v14' }],
]

/**
 * The twins, sign of the zodiac.
 */
export const ZodiacGemini = createAnimatedIcon({ name: 'ZodiacGemini', iconNode, ...ownMotion })
