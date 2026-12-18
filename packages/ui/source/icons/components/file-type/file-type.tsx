import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-type/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M9.38 11.5L14.62 11.5' }],
  ['path', { d: 'M12 11.5L12 17.5' }],
]

/**
 * A font file.
 */
export const FileType = createAnimatedIcon({ name: 'FileType', iconNode, ...ownMotion })
