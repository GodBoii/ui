import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-input/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10V7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1' }],
  ['path', { d: 'M1 13h9' }],
  ['path', { d: 'M7 10l3 3-3 3' }],
]

/**
 * Moves something into a folder.
 */
export const FolderInput = createAnimatedIcon({ name: 'FolderInput', iconNode, ...ownMotion })
