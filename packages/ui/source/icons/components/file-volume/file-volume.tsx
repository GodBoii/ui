import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-volume/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M8 14h1.5l2.5-2v6l-2.5-2H8z' }],
  ['path', { d: 'M14.5 13.5a2 2 0 0 1 0 3' }],
]

/**
 * An audio file.
 */
export const FileVolume = createAnimatedIcon({ name: 'FileVolume', iconNode, ...ownMotion })
