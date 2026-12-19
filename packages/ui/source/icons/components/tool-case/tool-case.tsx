import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tool-case/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 8, width: 20, height: 12, rx: 2 }],
  ['path', { d: 'M9 8V5h6v3' }],
  ['path', { d: 'M2 13h20' }],
  ['path', { d: 'M10 13v2h4v-2' }],
]

/**
 * A tool case.
 */
export const ToolCase = createAnimatedIcon({ name: 'ToolCase', iconNode, ...ownMotion })
