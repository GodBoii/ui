import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-output/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 10V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M11 14H2' }],
  ['path', { d: 'M5 11l-3 3 3 3' }],
]

/**
 * Takes something out of a file.
 */
export const FileOutput = createAnimatedIcon({ name: 'FileOutput', iconNode, ...ownMotion })
