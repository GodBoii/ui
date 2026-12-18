import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brain-circuit/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 5a3 3 0 0 0-6 1 3.5 3.5 0 0 0-2 5.5A3.5 3.5 0 0 0 6 17a3 3 0 0 0 6 1z' }],
  ['path', { d: 'M12 5a3 3 0 0 1 6 1 3.5 3.5 0 0 1 2 5.5A3.5 3.5 0 0 1 18 17a3 3 0 0 1-6 1z' }],
  ['path', { d: 'M15 9h3' }],
  ['path', { d: 'M15 15h3' }],
  ['circle', { cx: 19.5, cy: 9, r: 0.5 }],
]

/**
 * A brain with circuits.
 */
export const BrainCircuit = createAnimatedIcon({ name: 'BrainCircuit', iconNode, ...ownMotion })
