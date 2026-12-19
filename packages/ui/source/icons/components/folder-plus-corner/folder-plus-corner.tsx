import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-plus-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2' }],
  ['path', { d: 'M18 14.7L18 20.3' }],
  ['path', { d: 'M15.2 17.5L20.8 17.5' }],
]

/**
 * Adds a folder.
 */
export const FolderPlusCorner = createAnimatedIcon({
  name: 'FolderPlusCorner',
  iconNode,
  ...ownMotion,
})
