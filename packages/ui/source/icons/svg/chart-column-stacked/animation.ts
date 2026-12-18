import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1, 3],
      origin: '10px 17px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [2, 4],
      origin: '17px 17px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
