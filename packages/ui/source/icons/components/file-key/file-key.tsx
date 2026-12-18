import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-key/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M11.86 14.64L14.8 11.7' }],
  ['path', { d: 'M13.75 12.75L14.8 13.8' }],
  ['circle', { cx: 10.6, cy: 15.9, r: 1.75 }],
]

/**
 * A key file.
 */
export const FileKey = createAnimatedIcon({ name: 'FileKey', iconNode, ...ownMotion })
