import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fish-symbol/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M2 12c4-6 10-7 15-2l5-4v12l-5-4c-5 5-11 4-15-2z' }]]

/**
 * A fish symbol.
 */
export const FishSymbol = createAnimatedIcon({ name: 'FishSymbol', iconNode, ...ownMotion })
