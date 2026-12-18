import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-axis-3d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M9 11v7h7' }],
  ['path', { d: 'M9 18l4-4' }],
]

/**
 * A 3D model file.
 */
export const FileAxis3d = createAnimatedIcon({ name: 'FileAxis3d', iconNode, ...ownMotion })
