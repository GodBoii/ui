import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/faucet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9h8a6 6 0 0 1 6 6v1' }],
  ['path', { d: 'M4 13h8a2 2 0 0 1 2 2v1' }],
  ['path', { d: 'M8 9V5M5 5h6' }],
  ['path', { d: 'M16 19h.01M16 22h.01' }],
]

/**
 * A faucet.
 */
export const Faucet = createAnimatedIcon({ name: 'Faucet', iconNode, ...ownMotion })
