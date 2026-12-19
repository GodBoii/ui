import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '3px 5px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '3px 11px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '3px 18.5px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
