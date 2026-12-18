import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/azerbaijani-manat/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 20v-6a6 6 0 0 1 12 0v6' }],
  ['path', { d: 'M12 4v16' }],
]

/**
 * The Azerbaijani manat.
 */
export const AzerbaijaniManat = createAnimatedIcon({
  name: 'AzerbaijaniManat',
  iconNode,
  ...ownMotion,
})
