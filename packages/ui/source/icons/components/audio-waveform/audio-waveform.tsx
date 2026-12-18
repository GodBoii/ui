import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/audio-waveform/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M2 12h2l2-6 3 12 3-15 3 18 3-12 2 3h2' }]]

/**
 * A sound wave.
 */
export const AudioWaveform = createAnimatedIcon({ name: 'AudioWaveform', iconNode, ...ownMotion })
