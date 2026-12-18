import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '3px 6px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '3px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '3px 18px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      delay: 0.24,
      duration: 0.6,
    },
  ],
}
