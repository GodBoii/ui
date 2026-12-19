import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/replace/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 7, rx: 1 }],
  ['path', { d: 'M14 4h6v6h-6z' }],
  ['path', { d: 'M14 14h7v7h-7z' }],
  ['path', { d: 'M6 14v3a2 2 0 0 0 2 2h3' }],
  ['path', { d: 'M9 16l2 3-2 3' }],
]

/**
 * Replaces one with another.
 */
export const Replace = createAnimatedIcon({ name: 'Replace', iconNode, ...ownMotion })
