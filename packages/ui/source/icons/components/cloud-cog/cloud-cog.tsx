import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 18z' }],
  ['path', { d: 'M12 11.9L12 10.46M12 15.1L12 16.54M10.4 13.5L8.96 13.5M13.6 13.5L15.04 13.5' }],
  ['circle', { cx: 12, cy: 13.5, r: 1.6 }],
]

/**
 * Cloud settings.
 */
export const CloudCog = createAnimatedIcon({ name: 'CloudCog', iconNode, ...ownMotion })
