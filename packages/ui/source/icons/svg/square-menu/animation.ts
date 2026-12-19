import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['translateX(0px)', 'translateX(2.5px)', 'translateX(-1px)', 'translateX(0px)'],
      },
      delay: 0,
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: ['translateX(0px)', 'translateX(2.5px)', 'translateX(-1px)', 'translateX(0px)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: ['translateX(0px)', 'translateX(2.5px)', 'translateX(-1px)', 'translateX(0px)'],
      },
      delay: 0.24,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
