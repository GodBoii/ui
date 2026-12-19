import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/disc-album/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['circle', { cx: 12, cy: 12, r: 5 }],
  ['path', { d: 'M12 12h.01' }],
]

/**
 * An album.
 */
export const DiscAlbum = createAnimatedIcon({ name: 'DiscAlbum', iconNode, ...ownMotion })
