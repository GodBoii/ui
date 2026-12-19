import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 10.8px',
      keyframes: {
        transform: ['rotate(0deg) scale(1)', 'rotate(45deg) scale(0.7)', 'rotate(90deg) scale(1)'],
      },
      duration: 0.8,
    },
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0, 1, 0, 1],
      },
      delay: 0.2,
      duration: 0.8,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
