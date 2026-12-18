import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-symlink/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M8 16v-1a3 3 0 0 1 3-3h5' }],
  ['path', { d: 'M14 10l2 2-2 2' }],
]

/**
 * A link to a folder.
 */
export const FolderSymlink = createAnimatedIcon({ name: 'FolderSymlink', iconNode, ...ownMotion })
