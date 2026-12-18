import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.7,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.7,
    },
    {
      parts: [2],
      origin: '8px 18px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 17px',
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-12deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
