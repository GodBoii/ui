import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/drafting-compass/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 5, r: 2 }],
  ['path', { d: 'M11 7L5 21' }],
  ['path', { d: 'M13 7l6 14' }],
  ['path', { d: 'M7 16a8 8 0 0 0 10 0' }],
]

/**
 * A drafting compass.
 */
export const DraftingCompass = createAnimatedIcon({
  name: 'DraftingCompass',
  iconNode,
  ...ownMotion,
})
