import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      duration: 0.7,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-30deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      duration: 0.7,
    },
    {
      parts: [2],
      origin: '17px 21px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.45,
    },
  ],
}
