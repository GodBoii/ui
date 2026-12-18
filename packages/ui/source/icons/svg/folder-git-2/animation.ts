import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [2, 4],
      origin: '9.6px 15.4px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(5deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [1, 3],
      origin: '9.6px 15.4px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
