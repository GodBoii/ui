import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/replace-all/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 2, width: 6, height: 6, rx: 1 }],
  ['rect', { x: 2, y: 10, width: 6, height: 6, rx: 1 }],
  ['rect', { x: 14, y: 14, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M11 5h3a3 3 0 0 1 3 3v3' }],
  ['path', { d: 'M15 9l2 2 2-2' }],
]

/**
 * Replaces all.
 */
export const ReplaceAll = createAnimatedIcon({ name: 'ReplaceAll', iconNode, ...ownMotion })
