import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-box/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M12 9.4L8.8 11L8.8 15L12 16.6L15.2 15L15.2 11z' }],
  ['path', { d: 'M8.8 11L12 12.6L15.2 11' }],
  ['path', { d: 'M12 12.6L12 16.6' }],
]

/**
 * A folder of packages.
 */
export const FolderBox = createAnimatedIcon({ name: 'FolderBox', iconNode, ...ownMotion })
