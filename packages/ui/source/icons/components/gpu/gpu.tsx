import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gpu/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 11, rx: 2 }],
  ['circle', { cx: 8, cy: 11.5, r: 2.5 }],
  ['circle', { cx: 16, cy: 11.5, r: 2.5 }],
  ['path', { d: 'M5 17v3h6v-3' }],
]

/**
 * A graphics card.
 */
export const Gpu = createAnimatedIcon({ name: 'Gpu', iconNode, ...ownMotion })
