import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(90deg)'],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.5,
      duration: 0.6,
    },
  ],
}
