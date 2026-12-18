import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wifi-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 9a15 15 0 0 1 20 0' }],
  ['path', { d: 'M5.5 12.5a10 10 0 0 1 9-2.6' }],
  ['path', { d: 'M9 16a5 5 0 0 1 3-1.3' }],
  ['path', { d: 'M12 20h.01' }],
  ['path', { d: 'M16.5 17v-1a1.5 1.5 0 0 1 3 0v1' }],
  ['rect', { x: 15.5, y: 17, width: 5, height: 4, rx: 1 }],
]

/**
 * A secured wireless network.
 */
export const WifiLock = createAnimatedIcon({ name: 'WifiLock', iconNode, ...ownMotion })
