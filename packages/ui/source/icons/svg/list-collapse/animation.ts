import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.2px, 0px)',
          'translate(-0.3px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2, 3, 4],
      origin: '15.5px 12px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.8)', 'scaleY(1)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
