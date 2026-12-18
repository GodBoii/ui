import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/audio-lines-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10v4' }],
  ['path', { d: 'M7.5 6v12' }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M16.5 7v10' }],
  ['path', { d: 'M21 10v4' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * Audio that is off.
 */
export const AudioLinesX = createAnimatedIcon({ name: 'AudioLinesX', iconNode, ...ownMotion })
