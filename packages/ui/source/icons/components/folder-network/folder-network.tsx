import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-network/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.05 4.75A1.1 1.1 0 0 1 8.15 3.65L10.35 3.65L11.45 4.75L15.85 4.75A1.1 1.1 0 0 1 16.95 5.85L16.95 10.25A1.1 1.1 0 0 1 15.85 11.35L8.15 11.35A1.1 1.1 0 0 1 7.05 10.25z',
    },
  ],
  ['path', { d: 'M12 12.5V17' }],
  ['path', { d: 'M3 19h7' }],
  ['path', { d: 'M14 19h7' }],
  ['circle', { cx: 12, cy: 19, r: 2 }],
]

/**
 * A folder on a network.
 */
export const FolderNetwork = createAnimatedIcon({ name: 'FolderNetwork', iconNode, ...ownMotion })
