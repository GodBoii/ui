import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/funnel-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4L17.4 4L11.8 10.8L11.8 16.8L8.6 15.2L8.6 10.8z' }],
  ['path', { d: 'M18.5 13.4L18.5 18.6' }],
  ['path', { d: 'M15.9 16L21.1 16' }],
]

/**
 * Adds a filter.
 */
export const FunnelPlus = createAnimatedIcon({ name: 'FunnelPlus', iconNode, ...ownMotion })
