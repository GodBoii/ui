import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/certificate/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 19H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6' }],
  ['path', { d: 'M7 9h10M7 13h5' }],
  ['path', { d: 'M16.5 17l-.5 4 2-1 2 1-.5-4' }],
  ['circle', { cx: 18, cy: 15, r: 2.5 }],
]

/**
 * A certificate.
 */
export const Certificate = createAnimatedIcon({ name: 'Certificate', iconNode, ...ownMotion })
