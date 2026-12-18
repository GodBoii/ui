import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-x-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M15.4 15.4L19.6 19.6' }],
  ['path', { d: 'M19.6 15.4L15.4 19.6' }],
]

/**
 * Deletes a file.
 */
export const FileXCorner = createAnimatedIcon({ name: 'FileXCorner', iconNode, ...ownMotion })
