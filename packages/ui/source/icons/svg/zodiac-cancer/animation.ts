import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(180deg)'],
      },
      duration: 0.8,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
