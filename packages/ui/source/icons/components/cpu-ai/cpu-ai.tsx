import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cpu-ai/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 5, width: 14, height: 14, rx: 2 }],
  ['path', { d: 'M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3' }],
  ['path', { d: 'M9 15l1.5-5h1L13 15M9.6 13.5h2.8' }],
  ['path', { d: 'M15.5 10v5' }],
]

/**
 * A processor for AI.
 */
export const CpuAi = createAnimatedIcon({ name: 'CpuAi', iconNode, ...ownMotion })
