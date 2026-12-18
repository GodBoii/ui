import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-symlink/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M8 19v-1.5a3 3 0 0 1 3-3h5' }],
  ['path', { d: 'M13 11.5l3 3-3 3' }],
]

/**
 * A link to a file.
 */
export const FileSymlink = createAnimatedIcon({ name: 'FileSymlink', iconNode, ...ownMotion })
