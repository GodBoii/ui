import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '4px 20px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '9px 20px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '14px 20px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      delay: 0.24,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        opacity: [1, 0.3, 1],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
