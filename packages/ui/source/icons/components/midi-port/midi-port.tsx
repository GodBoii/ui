import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/midi-port/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M7 12h.01M17 12h.01M9 8h.01M15 8h.01M12 7h.01' }],
  ['path', { d: 'M10 17h4' }],
]

/**
 * A MIDI port.
 */
export const MidiPort = createAnimatedIcon({ name: 'MidiPort', iconNode, ...ownMotion })
