import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-signal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M8.5 13a5 5 0 0 1 7 0' }],
  ['path', { d: 'M10 15.5a2.5 2.5 0 0 1 4 0' }],
  ['path', { d: 'M12 18h.01' }],
]

/**
 * A file that is shared live.
 */
export const FileSignal = createAnimatedIcon({ name: 'FileSignal', iconNode, ...ownMotion })
