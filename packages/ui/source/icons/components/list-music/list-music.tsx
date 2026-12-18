import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-music/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h12' }],
  ['path', { d: 'M3 12h12' }],
  ['path', { d: 'M3 18h7' }],
  ['path', { d: 'M17.5 18V8l3.5 1.5' }],
  ['circle', { cx: 15, cy: 18, r: 2.5 }],
]

/**
 * A playlist.
 */
export const ListMusic = createAnimatedIcon({ name: 'ListMusic', iconNode, ...ownMotion })
