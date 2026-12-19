import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/type-outline/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M4 4h16v4h-1l-1-1h-4v13h2v1H8v-1h2V7H6L5 8H4z' }]]

/**
 * Text type in outline.
 */
export const TypeOutline = createAnimatedIcon({ name: 'TypeOutline', iconNode, ...ownMotion })
