import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-root/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M12 13.5V16' }],
  ['circle', { cx: 12, cy: 11.5, r: 2 }],
]

/**
 * The top folder.
 */
export const FolderRoot = createAnimatedIcon({ name: 'FolderRoot', iconNode, ...ownMotion })
