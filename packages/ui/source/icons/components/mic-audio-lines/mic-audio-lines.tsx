import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mic-audio-lines/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 3, width: 6, height: 11, rx: 3 }],
  ['path', { d: 'M4 11a7 7 0 0 0 14 0' }],
  ['path', { d: 'M11 18v3' }],
  ['path', { d: 'M20 7v6M22 9v2' }],
]

/**
 * Recording sound.
 */
export const MicAudioLines = createAnimatedIcon({ name: 'MicAudioLines', iconNode, ...ownMotion })
