import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-digit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M14 13l1.5-1v6' }],
  ['rect', { x: 8, y: 12, width: 3, height: 6, rx: 1.5 }],
]

/**
 * A file of numbers.
 */
export const FileDigit = createAnimatedIcon({ name: 'FileDigit', iconNode, ...ownMotion })
