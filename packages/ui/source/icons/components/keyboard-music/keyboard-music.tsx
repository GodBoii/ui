import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/keyboard-music/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
  ['path', { d: 'M7 4v8M12 4v8M17 4v8' }],
  ['path', { d: 'M2 12h20' }],
  ['path', { d: 'M7 12v8M12 12v8M17 12v8' }],
]

/**
 * A music keyboard.
 */
export const KeyboardMusic = createAnimatedIcon({ name: 'KeyboardMusic', iconNode, ...ownMotion })
