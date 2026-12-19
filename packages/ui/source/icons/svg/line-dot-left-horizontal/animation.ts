import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '21px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.1)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '6px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'],
      },
      delay: 0.15,
      duration: 0.45,
    },
  ],
}
