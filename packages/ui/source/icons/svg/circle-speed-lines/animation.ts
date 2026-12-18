import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.5px, 0px)',
          'translate(-0.38px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '6px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(1.6)', 'scaleX(1)'],
      },
      delay: 0.06,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '6px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(1.6)', 'scaleX(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '6px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(1.6)', 'scaleX(1)'],
      },
      delay: 0.18,
      duration: 0.6,
    },
  ],
}
