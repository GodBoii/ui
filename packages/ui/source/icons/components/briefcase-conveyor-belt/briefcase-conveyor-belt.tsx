import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/briefcase-conveyor-belt/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 5, width: 12, height: 10, rx: 1 }],
  ['path', { d: 'M10 5V3h4v2' }],
  ['path', { d: 'M3 19h18' }],
  ['path', { d: 'M12 9v2' }],
  ['circle', { cx: 6, cy: 21, r: 0.5 }],
  ['circle', { cx: 18, cy: 21, r: 0.5 }],
]

/**
 * Luggage on a belt.
 */
export const BriefcaseConveyorBelt = createAnimatedIcon({
  name: 'BriefcaseConveyorBelt',
  iconNode,
  ...ownMotion,
})
