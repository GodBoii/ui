import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/train-front-tunnel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 21V12a10 10 0 0 1 20 0v9' }],
  ['path', { d: 'M8 13h8' }],
  ['path', { d: 'M10 18l-1 3M14 18l1 3' }],
  ['rect', { x: 8, y: 9, width: 8, height: 9, rx: 3 }],
]

/**
 * A train in a tunnel.
 */
export const TrainFrontTunnel = createAnimatedIcon({
  name: 'TrainFrontTunnel',
  iconNode,
  ...ownMotion,
})
