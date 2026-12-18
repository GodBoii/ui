import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 3],
      origin: '8px 8px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [2, 4],
      origin: '8px 15px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
