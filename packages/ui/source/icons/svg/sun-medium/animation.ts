import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(45deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
