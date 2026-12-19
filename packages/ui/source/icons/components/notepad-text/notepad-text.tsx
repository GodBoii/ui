import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/notepad-text/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 4, width: 16, height: 18, rx: 2 }],
  ['path', { d: 'M8 2v4M12 2v4M16 2v4' }],
  ['path', { d: 'M8 11h8M8 15h8M8 19h4' }],
]

/**
 * A notepad.
 */
export const NotepadText = createAnimatedIcon({ name: 'NotepadText', iconNode, ...ownMotion })
