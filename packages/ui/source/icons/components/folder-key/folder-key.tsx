import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-key/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M11.87 13.13L14.6 10.4' }],
  ['path', { d: 'M13.62 11.38L14.6 12.35' }],
  ['circle', { cx: 10.7, cy: 14.3, r: 1.62 }],
]

/**
 * A folder of keys.
 */
export const FolderKey = createAnimatedIcon({ name: 'FolderKey', iconNode, ...ownMotion })
