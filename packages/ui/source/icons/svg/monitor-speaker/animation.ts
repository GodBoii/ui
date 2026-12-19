import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 2, 3],
      origin: '8.5px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [4],
      origin: '19.5px 16.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
