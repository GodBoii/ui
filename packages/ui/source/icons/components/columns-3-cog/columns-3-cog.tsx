import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/columns-3-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 18, cy: 18, r: 1.6 }],
  ['path', { d: 'M18 16.4L18 14.96M18 19.6L18 21.04M16.4 18L14.96 18M19.6 18L21.04 18' }],
  ['path', { d: 'M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6' }],
  ['path', { d: 'M9 3v18' }],
  ['path', { d: 'M15 3v8' }],
]

/**
 * Column settings.
 */
export const Columns3Cog = createAnimatedIcon({ name: 'Columns3Cog', iconNode, ...ownMotion })
