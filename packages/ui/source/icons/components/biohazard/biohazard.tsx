import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/biohazard/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M12 10a4 4 0 0 1-1-7.5' }],
  ['path', { d: 'M12 10a4 4 0 0 0 1-7.5' }],
  ['path', { d: 'M13.7 13a4 4 0 0 1 6.3 3.7' }],
  ['path', { d: 'M13.7 13a4 4 0 0 0 4.5 5.8' }],
  ['path', { d: 'M10.3 13a4 4 0 0 0-6.3 3.7' }],
  ['path', { d: 'M10.3 13a4 4 0 0 1-4.5 5.8' }],
]

/**
 * A biohazard sign.
 */
export const Biohazard = createAnimatedIcon({ name: 'Biohazard', iconNode, ...ownMotion })
