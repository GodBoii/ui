import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/videotape/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M2 9h20' }],
  ['path', { d: 'M10 14h4' }],
  ['circle', { cx: 8, cy: 14, r: 2 }],
  ['circle', { cx: 16, cy: 14, r: 2 }],
]

/**
 * A videotape.
 */
export const Videotape = createAnimatedIcon({ name: 'Videotape', iconNode, ...ownMotion })
