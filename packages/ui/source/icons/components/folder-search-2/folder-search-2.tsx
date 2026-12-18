import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-search-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2' }],
  ['path', { d: 'M18.34 17.84L20.3 19.8' }],
  ['circle', { cx: 16.8, cy: 16.3, r: 2.1 }],
]

/**
 * Searches folders.
 */
export const FolderSearch2 = createAnimatedIcon({ name: 'FolderSearch2', iconNode, ...ownMotion })
