import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/building-complex-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 15L17 21' }],
  ['path', { d: 'M14 18L20 18' }],
  ['path', { d: 'M12 13V4a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v8' }],
  ['path', { d: 'M6 13h1M6 17h1' }],
  ['path', { d: 'M15 7h3' }],
  ['rect', { x: 3, y: 9, width: 7, height: 12, rx: 1 }],
]

/**
 * Adds a building.
 */
export const BuildingComplexPlus = createAnimatedIcon({
  name: 'BuildingComplexPlus',
  iconNode,
  ...ownMotion,
})
