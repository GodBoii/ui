import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wallpaper/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 14, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M3 13l5-5 4 4 2-2 7 7' }],
]

/**
 * A wallpaper.
 */
export const Wallpaper = createAnimatedIcon({ name: 'Wallpaper', iconNode, ...ownMotion })
