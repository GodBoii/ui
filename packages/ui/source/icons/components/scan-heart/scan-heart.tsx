import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scan-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  [
    'path',
    {
      d: 'M12 14C10 12.7 8.5 11.3 8.5 9.8A1.8 1.8 0 0 1 12 9.3A1.8 1.8 0 0 1 15.5 9.8C15.5 11.3 14 12.7 12 14z',
    },
  ],
]

/**
 * Scans health.
 */
export const ScanHeart = createAnimatedIcon({ name: 'ScanHeart', iconNode, ...ownMotion })
