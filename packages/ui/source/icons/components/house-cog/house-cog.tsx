import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M12 12.9L12 11.46M12 16.1L12 17.54M10.4 14.5L8.96 14.5M13.6 14.5L15.04 14.5' }],
  ['circle', { cx: 12, cy: 14.5, r: 1.6 }],
]

/**
 * Home settings.
 */
export const HouseCog = createAnimatedIcon({ name: 'HouseCog', iconNode, ...ownMotion })
