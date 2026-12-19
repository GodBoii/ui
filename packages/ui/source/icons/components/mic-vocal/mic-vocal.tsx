import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mic-vocal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 16, cy: 8, r: 4 }],
  ['path', { d: 'M13 11L4 20l1 1 9-9' }],
  ['path', { d: 'M7 17l-2-2' }],
]

/**
 * A vocal microphone.
 */
export const MicVocal = createAnimatedIcon({ name: 'MicVocal', iconNode, ...ownMotion })
