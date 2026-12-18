import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-users/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M8.22 16.36A2.94 2.94 0 0 1 14.1 16.36' }],
  ['path', { d: 'M13.68 9.85A1.68 1.68 0 0 1 13.68 12.79' }],
  ['path', { d: 'M14.52 13.84A2.94 2.94 0 0 1 15.78 16.36' }],
  ['circle', { cx: 11.16, cy: 11.32, r: 1.68 }],
]

/**
 * A shared folder.
 */
export const FolderUsers = createAnimatedIcon({ name: 'FolderUsers', iconNode, ...ownMotion })
