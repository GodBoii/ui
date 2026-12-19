import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-badge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M10.5 15.2 10 19l2-1 2 1-.5-3.8' }],
  ['circle', { cx: 12, cy: 13, r: 2.5 }],
]

/**
 * A certified file.
 */
export const FileBadge = createAnimatedIcon({ name: 'FileBadge', iconNode, ...ownMotion })
