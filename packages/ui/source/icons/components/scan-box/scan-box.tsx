import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scan-box/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['path', { d: 'M12 7.95L8.4 9.75L8.4 14.25L12 16.05L15.6 14.25L15.6 9.75z' }],
  ['path', { d: 'M8.4 9.75L12 11.55L15.6 9.75' }],
  ['path', { d: 'M12 11.55L12 16.05' }],
]

/**
 * Scans a package.
 */
export const ScanBox = createAnimatedIcon({ name: 'ScanBox', iconNode, ...ownMotion })
