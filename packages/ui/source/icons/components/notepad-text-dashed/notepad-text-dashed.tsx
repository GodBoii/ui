import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/notepad-text-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 8V6a2 2 0 0 1 2-2h1' }],
  ['path', { d: 'M11 4h2' }],
  ['path', { d: 'M17 4h1a2 2 0 0 1 2 2v2' }],
  ['path', { d: 'M20 12v2' }],
  ['path', { d: 'M20 18v2h-3' }],
  ['path', { d: 'M13 22h-2' }],
  ['path', { d: 'M7 22H6a2 2 0 0 1-2-2v-1' }],
  ['path', { d: 'M4 12v3' }],
  ['path', { d: 'M8 2v3M12 2v3M16 2v3' }],
  ['path', { d: 'M8 11h8M8 15h6' }],
]

/**
 * A draft notepad.
 */
export const NotepadTextDashed = createAnimatedIcon({
  name: 'NotepadTextDashed',
  iconNode,
  ...ownMotion,
})
