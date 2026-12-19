import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/laptop-minimal-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 5, width: 14, height: 10, rx: 2 }],
  ['path', { d: 'M3 19h18' }],
  ['path', { d: 'M9.9 10L11.4 11.5L14.4 8.5' }],
]

/**
 * A ready computer.
 */
export const LaptopMinimalCheck = createAnimatedIcon({
  name: 'LaptopMinimalCheck',
  iconNode,
  ...ownMotion,
})
