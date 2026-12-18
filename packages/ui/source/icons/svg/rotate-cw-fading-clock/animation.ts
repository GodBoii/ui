import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 2, 3],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      duration: 0.6,
    },
    {
      parts: [0, 4, 5],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(20deg)', 'rotate(-10deg)', 'rotate(0deg)'],
      },
      duration: 0.6,
    },
    {
      parts: [6],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(360deg)'],
      },
      delay: 0.1,
      duration: 0.8,
    },
  ],
}
