import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(360deg)'],
      },
      duration: 0.9,
    },
    {
      parts: [4, 5, 6, 7],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(360deg)'],
      },
      duration: 0.9,
    },
    {
      parts: [8],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
