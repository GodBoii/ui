import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plug-zap/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 12h9v2a5 5 0 0 1-9 0z' }],
  ['path', { d: 'M6 7v5M11 7v5' }],
  ['path', { d: 'M8.5 19v3' }],
  ['path', { d: 'M18 3l-3 5h4l-3 5' }],
]

/**
 * Power from a plug.
 */
export const PlugZap = createAnimatedIcon({ name: 'PlugZap', iconNode, ...ownMotion })
