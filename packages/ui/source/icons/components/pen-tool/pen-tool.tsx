import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pen-tool/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l7 8-3 8H8l-3-8z' }],
  ['path', { d: 'M12 3v7' }],
  ['path', { d: 'M8 19v2h8v-2' }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
]

/**
 * A pen tool.
 */
export const PenTool = createAnimatedIcon({ name: 'PenTool', iconNode, ...ownMotion })
