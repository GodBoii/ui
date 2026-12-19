import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/copy-slash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }],
  ['path', { d: 'M5 15V6a2 2 0 0 1 2-2h9' }],
  ['path', { d: 'M12 17l5-5' }],
]

/**
 * Copying is not allowed.
 */
export const CopySlash = createAnimatedIcon({ name: 'CopySlash', iconNode, ...ownMotion })
