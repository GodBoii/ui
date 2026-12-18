import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pin-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 20c-3.5-3.7-6-7-6-10a7 7 0 0 1 13.5-2.5' }],
  ['path', { d: 'M14 21L14.5 18.5L19.5 13.5A1.4 1.4 0 0 1 21.5 15.5L16.5 20.5z' }],
  ['circle', { cx: 12, cy: 10, r: 2 }],
]

/**
 * Edits a location.
 */
export const MapPinPen = createAnimatedIcon({ name: 'MapPinPen', iconNode, ...ownMotion })
