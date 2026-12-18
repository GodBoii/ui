import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/virus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 5 }],
  ['path', { d: 'M12 2v5M12 17v5M2 12h5M17 12h5' }],
  ['path', { d: 'M10 2h4M10 22h4M2 10v4M22 10v4' }],
]

/**
 * A virus.
 */
export const Virus = createAnimatedIcon({ name: 'Virus', iconNode, ...ownMotion })
