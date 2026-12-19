import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/server-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 8, rx: 2 }],
  ['rect', { x: 3, y: 13, width: 18, height: 8, rx: 2 }],
  ['path', { d: 'M7 7h.01' }],
  ['path', { d: 'M7 17h.01' }],
  ['path', { d: 'M15 15.8L15 14.72M15 18.2L15 19.28M13.8 17L12.72 17M16.2 17L17.28 17' }],
  ['circle', { cx: 15, cy: 17, r: 1.2 }],
]

/**
 * Server settings.
 */
export const ServerCog = createAnimatedIcon({ name: 'ServerCog', iconNode, ...ownMotion })
