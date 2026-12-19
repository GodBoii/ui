import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 15px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-12deg)', 'rotate(6deg)', 'rotate(0deg)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 20px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.15,
      duration: 0.45,
    },
  ],
}
