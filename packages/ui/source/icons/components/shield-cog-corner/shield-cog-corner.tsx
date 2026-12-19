import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-cog-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V6l-8-3-8 3v6c0 4.5 3.4 7.8 8 9' }],
  ['path', { d: 'M18 16.2L18 14.58M18 19.8L18 21.42M16.2 18L14.58 18M19.8 18L21.42 18' }],
  ['circle', { cx: 18, cy: 18, r: 1.8 }],
]

/**
 * Security settings.
 */
export const ShieldCogCorner = createAnimatedIcon({
  name: 'ShieldCogCorner',
  iconNode,
  ...ownMotion,
})
