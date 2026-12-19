import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '13px 13px',
      keyframes: {
        transform: [
          'translate(0px, 0px) scale(1)',
          'translate(-0.55px, -0.55px) scale(0.8)',
          'translate(0px, 0px) scale(1.08)',
          'translate(0px, 0px) scale(1)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
