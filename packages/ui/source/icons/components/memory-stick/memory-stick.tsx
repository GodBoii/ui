import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/memory-stick/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 10, rx: 1 }],
  ['path', { d: 'M6 10v2M10 10v2M14 10v2M18 10v2' }],
  ['path', { d: 'M5 16v3M9 16v3M15 16v3M19 16v3' }],
]

/**
 * A memory stick.
 */
export const MemoryStick = createAnimatedIcon({ name: 'MemoryStick', iconNode, ...ownMotion })
