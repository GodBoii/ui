import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brain-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 5a3 3 0 0 0-6 1 3.5 3.5 0 0 0-2 5.5A3.5 3.5 0 0 0 6 17a3 3 0 0 0 6 1z' }],
  ['path', { d: 'M12 5a3 3 0 0 1 6 1 3.5 3.5 0 0 1 2 5.5A3.5 3.5 0 0 1 18 17a3 3 0 0 1-6 1z' }],
  ['path', { d: 'M12 10.2L12 8.58M12 13.8L12 15.42M10.2 12L8.58 12M13.8 12L15.42 12' }],
  ['circle', { cx: 12, cy: 12, r: 1.8 }],
]

/**
 * A thinking machine.
 */
export const BrainCog = createAnimatedIcon({ name: 'BrainCog', iconNode, ...ownMotion })
