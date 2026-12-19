import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wifi-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 9a15 15 0 0 1 20 0' }],
  ['path', { d: 'M5.5 12.5a10 10 0 0 1 9-2.6' }],
  ['path', { d: 'M9 16a5 5 0 0 1 3-1.3' }],
  ['path', { d: 'M12 20h.01' }],
  ['path', { d: 'M18 16.2L18 14.58M18 19.8L18 21.42M16.2 18L14.58 18M19.8 18L21.42 18' }],
  ['circle', { cx: 18, cy: 18, r: 1.8 }],
]

/**
 * Wireless settings.
 */
export const WifiCog = createAnimatedIcon({ name: 'WifiCog', iconNode, ...ownMotion })
