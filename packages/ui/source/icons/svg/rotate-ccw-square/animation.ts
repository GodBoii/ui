import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-25deg)', 'rotate(12.5deg)', 'rotate(0deg)'],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
