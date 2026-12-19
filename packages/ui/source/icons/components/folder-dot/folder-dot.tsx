import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['circle', { cx: 12, cy: 13, r: 1 }],
]

/**
 * A folder with changes.
 */
export const FolderDot = createAnimatedIcon({ name: 'FolderDot', iconNode, ...ownMotion })
