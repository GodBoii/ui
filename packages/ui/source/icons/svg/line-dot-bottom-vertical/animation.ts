import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 3px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.3)', 'scaleY(1.1)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 18px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.15,
      duration: 0.45,
    },
  ],
}
