import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 10px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(5deg)', 'rotate(0deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
