import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      origin: '12px 20px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(1.1)', 'scaleY(0.95)', 'scaleY(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
