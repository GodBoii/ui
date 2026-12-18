import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sun-snow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8, cy: 12, r: 3 }],
  ['path', { d: 'M8 4v2M8 18v2M2 12h1' }],
  ['path', { d: 'M3.8 7.8l1.4 1.4M3.8 16.2l1.4-1.4' }],
  ['path', { d: 'M17 5v14M14 7l3 2 3-2M14 17l3-2 3 2' }],
  ['path', { d: 'M13 12h8' }],
]

/**
 * Sun and snow.
 */
export const SunSnow = createAnimatedIcon({ name: 'SunSnow', iconNode, ...ownMotion })
