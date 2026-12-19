import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-code-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M16.1 15.4L14 17.5L16.1 19.6' }],
  ['path', { d: 'M18.9 15.4L21 17.5L18.9 19.6' }],
]

/**
 * A code file.
 */
export const FileCodeCorner = createAnimatedIcon({ name: 'FileCodeCorner', iconNode, ...ownMotion })
