import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-output/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10V7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1' }],
  ['path', { d: 'M10 13H1' }],
  ['path', { d: 'M4 10l-3 3 3 3' }],
]

/**
 * Moves something out of a folder.
 */
export const FolderOutput = createAnimatedIcon({ name: 'FolderOutput', iconNode, ...ownMotion })
