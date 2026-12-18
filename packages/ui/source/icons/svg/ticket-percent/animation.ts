import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-7deg)', 'rotate(5deg)', 'rotate(0deg)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-20deg)', 'rotate(10deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.2,
      duration: 0.45,
    },
  ],
}
