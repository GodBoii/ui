import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pencil-ruler/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20l1-4 10-10 3 3-10 10z' }],
  ['path', { d: 'M13 8l3 3' }],
  ['path', { d: 'M16 13v2M19 13v3' }],
  ['rect', { x: 13, y: 13, width: 8, height: 8, rx: 1 }],
]

/**
 * A pencil and a ruler.
 */
export const PencilRuler = createAnimatedIcon({ name: 'PencilRuler', iconNode, ...ownMotion })
