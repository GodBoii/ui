import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-input/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 10V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M2 14h9' }],
  ['path', { d: 'M8 11l3 3-3 3' }],
]

/**
 * Brings something into a file.
 */
export const FileInput = createAnimatedIcon({ name: 'FileInput', iconNode, ...ownMotion })
