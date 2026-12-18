import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.85)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
