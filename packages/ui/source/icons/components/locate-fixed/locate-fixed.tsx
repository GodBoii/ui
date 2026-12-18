import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/locate-fixed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 7 }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['circle', { cx: 12, cy: 12, r: 0.5 }],
  ['path', { d: 'M12 2v3' }],
  ['path', { d: 'M12 19v3' }],
  ['path', { d: 'M2 12h3' }],
  ['path', { d: 'M19 12h3' }],
]

/**
 * A fixed location.
 */
export const LocateFixed = createAnimatedIcon({ name: 'LocateFixed', iconNode, ...ownMotion })
