import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/table-properties/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M15 3v18' }],
  ['path', { d: 'M7 8h4' }],
  ['path', { d: 'M7 12h4' }],
  ['path', { d: 'M7 16h4' }],
]

/**
 * The properties of a table.
 */
export const TableProperties = createAnimatedIcon({
  name: 'TableProperties',
  iconNode,
  ...ownMotion,
})
