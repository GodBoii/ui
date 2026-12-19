import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scan-qr-code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['path', { d: 'M14 14h3v3' }],
  ['rect', { x: 7, y: 7, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 13, y: 7, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 7, y: 13, width: 4, height: 4, rx: 1 }],
]

/**
 * Scans a QR code.
 */
export const ScanQrCode = createAnimatedIcon({ name: 'ScanQrCode', iconNode, ...ownMotion })
