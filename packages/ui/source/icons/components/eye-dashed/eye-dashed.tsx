import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eye-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12c1-2 2-3.5 4-4.5' }],
  ['path', { d: 'M10 6.2a9 9 0 0 1 4 0' }],
  ['path', { d: 'M17 7.5c2 1 3 2.5 4 4.5' }],
  ['path', { d: 'M21 12c-1 2-2 3.5-4 4.5' }],
  ['path', { d: 'M14 17.8a9 9 0 0 1-4 0' }],
  ['path', { d: 'M7 16.5c-2-1-3-2.5-4-4.5' }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
]

/**
 * An eye that is partly hidden.
 */
export const EyeDashed = createAnimatedIcon({ name: 'EyeDashed', iconNode, ...ownMotion })
