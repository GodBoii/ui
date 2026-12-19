import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 21px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.85)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
  ],
}
