import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-type-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M15.05 14.7L19.95 14.7' }],
  ['path', { d: 'M17.5 14.7L17.5 20.3' }],
]

/**
 * A font file.
 */
export const FileTypeCorner = createAnimatedIcon({ name: 'FileTypeCorner', iconNode, ...ownMotion })
