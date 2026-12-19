import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-video/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h12' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M3 18h9' }],
  ['path', { d: 'M15 10v8l6-4z' }],
]

/**
 * A video playlist.
 */
export const ListVideo = createAnimatedIcon({ name: 'ListVideo', iconNode, ...ownMotion })
