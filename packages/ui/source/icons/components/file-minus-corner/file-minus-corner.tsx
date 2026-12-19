import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-minus-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M14.7 17.5L20.3 17.5' }],
]

/**
 * Removes a file.
 */
export const FileMinusCorner = createAnimatedIcon({
  name: 'FileMinusCorner',
  iconNode,
  ...ownMotion,
})
