import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6z' }],
  ['path', { d: 'M12 9.7L12 8.08M12 13.3L12 14.92M10.2 11.5L8.58 11.5M13.8 11.5L15.42 11.5' }],
  ['circle', { cx: 12, cy: 11.5, r: 1.8 }],
]

/**
 * Security settings.
 */
export const ShieldCog = createAnimatedIcon({ name: 'ShieldCog', iconNode, ...ownMotion })
