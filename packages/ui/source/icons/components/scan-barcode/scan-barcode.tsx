import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scan-barcode/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['path', { d: 'M7 8v8' }],
  ['path', { d: 'M10 8v8' }],
  ['path', { d: 'M13 8v8' }],
  ['path', { d: 'M17 8v8' }],
]

/**
 * Scans a barcode.
 */
export const ScanBarcode = createAnimatedIcon({ name: 'ScanBarcode', iconNode, ...ownMotion })
