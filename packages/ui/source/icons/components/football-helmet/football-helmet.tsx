import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/football-helmet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 14a8 8 0 0 1 16-2v4h-6l-2 4H6a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M14 16h7' }],
  ['path', { d: 'M17 16v4' }],
  ['circle', { cx: 9, cy: 12, r: 1 }],
]

/**
 * A football helmet.
 */
export const FootballHelmet = createAnimatedIcon({ name: 'FootballHelmet', iconNode, ...ownMotion })
