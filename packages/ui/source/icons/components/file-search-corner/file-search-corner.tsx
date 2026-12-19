import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-search-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M18.34 18.34L20.3 20.3' }],
  ['circle', { cx: 16.8, cy: 16.8, r: 2.1 }],
]

/**
 * Finds a file.
 */
export const FileSearchCorner = createAnimatedIcon({
  name: 'FileSearchCorner',
  iconNode,
  ...ownMotion,
})
