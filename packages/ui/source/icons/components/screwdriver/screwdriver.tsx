import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/screwdriver/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3l7 7-3 3-7-7z' }],
  ['path', { d: 'M11 13l-7 7' }],
  ['path', { d: 'M15 7l3 3' }],
]

/**
 * A screwdriver.
 */
export const Screwdriver = createAnimatedIcon({ name: 'Screwdriver', iconNode, ...ownMotion })
