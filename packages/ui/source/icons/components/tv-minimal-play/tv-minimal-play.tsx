import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tv-minimal-play/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M7 21h10' }],
  ['path', { d: 'M10 8l5 3-5 3z' }],
]

/**
 * Plays on a screen.
 */
export const TvMinimalPlay = createAnimatedIcon({ name: 'TvMinimalPlay', iconNode, ...ownMotion })
