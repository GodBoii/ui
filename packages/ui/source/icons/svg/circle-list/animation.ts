import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '10.5px 9px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '10.5px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '10.5px 15px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.28,
      duration: 0.6,
    },
  ],
}
