import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/aperture/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M14.3 3.3 9 12.5' }],
  ['path', { d: 'M20.6 9.5H10' }],
  ['path', { d: 'M17.5 19 12.7 10.5' }],
  ['path', { d: 'M7 19.5l5-8.8' }],
]

/**
 * A camera aperture.
 */
export const Aperture = createAnimatedIcon({ name: 'Aperture', iconNode, ...ownMotion })
