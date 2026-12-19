import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-box/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M12 10.72L8.64 12.4L8.64 16.6L12 18.28L15.36 16.6L15.36 12.4z' }],
  ['path', { d: 'M8.64 12.4L12 14.08L15.36 12.4' }],
  ['path', { d: 'M12 14.08L12 18.28' }],
]

/**
 * A package file.
 */
export const FileBox = createAnimatedIcon({ name: 'FileBox', iconNode, ...ownMotion })
