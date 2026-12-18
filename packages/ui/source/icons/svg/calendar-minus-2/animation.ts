import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.8px)',
          'translate(0px, 0.45px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.45,
    },
    {
      parts: [4],
      origin: '17.5px 17.5px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.04)', 'scaleX(1)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
