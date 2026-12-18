import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
  ['path', { d: 'M2 15h20' }],
  ['path', { d: 'M7 17.5h.01M12 17.5h.01M17 17.5h.01' }],
]

/**
 * A dock of apps.
 */
export const Dock = createAnimatedIcon({ name: 'Dock', iconNode, ...ownMotion })
