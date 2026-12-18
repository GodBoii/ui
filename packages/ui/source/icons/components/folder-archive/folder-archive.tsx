import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-archive/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  [
    'path',
    {
      d: 'M9.06 11.52L9.06 16.14A0.42 0.42 0 0 0 9.48 16.56L14.52 16.56A0.42 0.42 0 0 0 14.94 16.14L14.94 11.52',
    },
  ],
  ['path', { d: 'M11.16 13.2L12.84 13.2' }],
  ['rect', { x: 8.22, y: 9.84, width: 7.56, height: 1.68, rx: 0.42 }],
]

/**
 * An archived folder.
 */
export const FolderArchive = createAnimatedIcon({ name: 'FolderArchive', iconNode, ...ownMotion })
