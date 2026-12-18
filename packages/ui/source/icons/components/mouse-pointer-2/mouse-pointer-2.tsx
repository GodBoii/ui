import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mouse-pointer-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M4 4l7 17 2.5-7.5L21 11z' }]]

/**
 * An arrow cursor.
 */
export const MousePointer2 = createAnimatedIcon({ name: 'MousePointer2', iconNode, ...ownMotion })
