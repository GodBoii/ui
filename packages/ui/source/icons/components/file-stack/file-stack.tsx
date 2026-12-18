import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-stack/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M16 2h-5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7z' }],
  ['path', { d: 'M16 2v5h5' }],
  ['path', { d: 'M6 6v11a2 2 0 0 0 2 2h9' }],
  ['path', { d: 'M3 9v11a2 2 0 0 0 2 2h9' }],
]

/**
 * A stack of files.
 */
export const FileStack = createAnimatedIcon({ name: 'FileStack', iconNode, ...ownMotion })
