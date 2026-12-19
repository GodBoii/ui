import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wifi-sync/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 9a15 15 0 0 1 20 0' }],
  ['path', { d: 'M5.5 12.5a10 10 0 0 1 9-2.6' }],
  ['path', { d: 'M9 16a5 5 0 0 1 3-1.3' }],
  ['path', { d: 'M12 20h.01' }],
  ['path', { d: 'M20.8 17.65A2.8 2.8 0 0 0 15.9 16.07L15.2 16.95' }],
  ['path', { d: 'M15.2 15.2L15.2 16.95L16.95 16.95' }],
  ['path', { d: 'M15.2 18.35A2.8 2.8 0 0 0 20.1 19.93L20.8 19.05' }],
  ['path', { d: 'M20.8 20.8L20.8 19.05L19.05 19.05' }],
]

/**
 * Reconnects a wireless network.
 */
export const WifiSync = createAnimatedIcon({ name: 'WifiSync', iconNode, ...ownMotion })
