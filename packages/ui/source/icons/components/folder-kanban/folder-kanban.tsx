import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-kanban/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M8 10v5' }],
  ['path', { d: 'M12 10v3' }],
  ['path', { d: 'M16 10v4' }],
]

/**
 * A folder of boards.
 */
export const FolderKanban = createAnimatedIcon({ name: 'FolderKanban', iconNode, ...ownMotion })
