import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '18px 18px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(90deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '7.5px 21px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.1,
      duration: 0.55,
    },
    {
      parts: [4],
      origin: '14px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.17,
      duration: 0.55,
    },
  ],
}
