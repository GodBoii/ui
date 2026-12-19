import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hot-air-balloon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2a7 7 0 0 1 7 7c0 4-4 7-5 8h-4c-1-1-5-4-5-8a7 7 0 0 1 7-7z' }],
  ['path', { d: 'M12 2c-2 2-2 13 0 15' }],
  ['path', { d: 'M10 17v2M14 17v2' }],
  ['rect', { x: 10, y: 19, width: 4, height: 3, rx: 1 }],
]

/**
 * A hot air balloon.
 */
export const HotAirBalloon = createAnimatedIcon({ name: 'HotAirBalloon', iconNode, ...ownMotion })
