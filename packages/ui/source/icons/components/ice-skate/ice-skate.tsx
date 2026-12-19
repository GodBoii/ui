import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ice-skate/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3v12h13a2 2 0 0 0 0-4l-6-2V3z' }],
  ['path', { d: 'M4 19h16a2 2 0 0 0 2-2' }],
  ['path', { d: 'M8 15v4M17 15v4' }],
]

/**
 * An ice skate.
 */
export const IceSkate = createAnimatedIcon({ name: 'IceSkate', iconNode, ...ownMotion })
