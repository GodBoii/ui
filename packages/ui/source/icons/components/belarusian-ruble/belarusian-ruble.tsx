import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/belarusian-ruble/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4h9' }],
  ['path', { d: 'M8 4v16h4a4 4 0 0 0 0-8H8' }],
  ['path', { d: 'M5 17h7' }],
]

/**
 * The Belarusian ruble.
 */
export const BelarusianRuble = createAnimatedIcon({
  name: 'BelarusianRuble',
  iconNode,
  ...ownMotion,
})
