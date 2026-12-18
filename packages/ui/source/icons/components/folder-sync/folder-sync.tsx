import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-sync/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M15.2 12.6A3.2 3.2 0 0 0 9.6 10.8L8.8 11.8' }],
  ['path', { d: 'M8.8 9.8L8.8 11.8L10.8 11.8' }],
  ['path', { d: 'M8.8 13.4A3.2 3.2 0 0 0 14.4 15.2L15.2 14.2' }],
  ['path', { d: 'M15.2 16.2L15.2 14.2L13.2 14.2' }],
]

/**
 * Syncs a folder.
 */
export const FolderSync = createAnimatedIcon({ name: 'FolderSync', iconNode, ...ownMotion })
