import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pinned/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 17c-3-3-5-5.5-5-8a5 5 0 0 1 10 0c0 2.5-2 5-5 8z' }],
  ['path', { d: 'M8 17c-3 .5-5 1.5-5 2.5 0 1.4 4 2.5 9 2.5s9-1.1 9-2.5c0-1-2-2-5-2.5' }],
  ['circle', { cx: 12, cy: 9, r: 1.5 }],
]

/**
 * A pinned place.
 */
export const MapPinned = createAnimatedIcon({ name: 'MapPinned', iconNode, ...ownMotion })
