import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/blinds/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 3h18' }],
  ['path', { d: 'M4 3v13h16V3' }],
  ['path', { d: 'M4 7.5h16' }],
  ['path', { d: 'M4 12h16' }],
  ['path', { d: 'M12 16v3' }],
  ['circle', { cx: 12, cy: 20, r: 1 }],
]

/**
 * Window blinds.
 */
export const Blinds = createAnimatedIcon({ name: 'Blinds', iconNode, ...ownMotion })
