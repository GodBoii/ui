import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/avocado/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c-3 0-4 4-5 7-1 3-3 5-3 7a8 6 0 0 0 16 0c0-2-2-4-3-7-1-3-2-7-5-7z' }],
  ['circle', { cx: 12, cy: 16, r: 2.5 }],
]

/**
 * An avocado.
 */
export const Avocado = createAnimatedIcon({ name: 'Avocado', iconNode, ...ownMotion })
