import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '12px 20px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      duration: 0.45,
    },
    {
      parts: [0, 1, 2],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '14.5px 21px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-12deg)', 'rotate(6deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
