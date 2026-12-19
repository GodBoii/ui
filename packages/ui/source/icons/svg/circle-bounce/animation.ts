import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 3px)',
          'translate(0px, -0.75px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 20px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(1.3)', 'scaleX(0.9)', 'scaleX(1)'],
      },
      duration: 0.6,
    },
  ],
}
