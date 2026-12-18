import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '9px 8px',
      keyframes: {
        transform: [
          'translate(0px, 0px) scale(1)',
          'translate(-0.8px, -0.8px) scale(0.8)',
          'translate(0px, 0px) scale(1.08)',
          'translate(0px, 0px) scale(1)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1, 2, 3],
      origin: '7px 7px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.1,
      duration: 0.55,
    },
  ],
}
