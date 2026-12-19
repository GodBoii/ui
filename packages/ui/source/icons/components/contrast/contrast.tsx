import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/contrast/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 3a9 9 0 0 1 0 18z' }],
]

/**
 * Contrast.
 */
export const Contrast = createAnimatedIcon({ name: 'Contrast', iconNode, ...ownMotion })
