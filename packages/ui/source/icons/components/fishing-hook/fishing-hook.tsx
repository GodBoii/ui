import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fishing-hook/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 3, r: 1 }],
  ['path', { d: 'M12 4v12a3 3 0 0 1-6 0v-3l2 2' }],
]

/**
 * A fishing hook.
 */
export const FishingHook = createAnimatedIcon({ name: 'FishingHook', iconNode, ...ownMotion })
