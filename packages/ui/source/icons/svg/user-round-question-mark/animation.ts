import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.7,
    },
    {
      parts: [2, 3],
      origin: '18px 17px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-14deg)', 'rotate(7deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
