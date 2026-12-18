import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wifi-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 9a15 15 0 0 1 20 0' }],
  ['path', { d: 'M5.5 12.5a10 10 0 0 1 9-2.6' }],
  ['path', { d: 'M9 16a5 5 0 0 1 3-1.3' }],
  ['path', { d: 'M12 20h.01' }],
  ['path', { d: 'M14 21L14.5 18.5L19.5 13.5A1.4 1.4 0 0 1 21.5 15.5L16.5 20.5z' }],
]

/**
 * Edits a wireless network.
 */
export const WifiPen = createAnimatedIcon({ name: 'WifiPen', iconNode, ...ownMotion })
