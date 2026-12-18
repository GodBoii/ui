import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-lines-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M5 3v18M12 3v18M19 3v18' }]]

/**
 * Vertical grid lines.
 */
export const GridLinesVertical = createAnimatedIcon({
  name: 'GridLinesVertical',
  iconNode,
  ...ownMotion,
})
