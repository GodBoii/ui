import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-git-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M9.6 9.4L9.6 14.2' }],
  ['path', { d: 'M14.4 11.8A3.6 3.6 0 0 1 10.8 15.4' }],
  ['circle', { cx: 9.6, cy: 15.4, r: 1.2 }],
  ['circle', { cx: 14.4, cy: 10.6, r: 1.2 }],
]

/**
 * A folder of branches.
 */
export const FolderGit2 = createAnimatedIcon({ name: 'FolderGit2', iconNode, ...ownMotion })
