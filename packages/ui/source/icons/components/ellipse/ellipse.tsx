import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ellipse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['ellipse', { cx: 12, cy: 12, rx: 10, ry: 6 }]]

/**
 * An ellipse.
 */
export const Ellipse = createAnimatedIcon({ name: 'Ellipse', iconNode, ...ownMotion })
