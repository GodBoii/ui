import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 3],
      origin: '11.7px 12px',
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(1.5px, 0px)', 'translate(0px, 0px)'],
      },
      delay: 0,
      duration: 0.6,
    },
    {
      parts: [1, 4],
      origin: '11.7px 12px',
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(1.5px, 0px)', 'translate(0px, 0px)'],
      },
      delay: 0.14,
      duration: 0.6,
    },
    {
      parts: [2, 5],
      origin: '11.7px 12px',
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(1.5px, 0px)', 'translate(0px, 0px)'],
      },
      delay: 0.28,
      duration: 0.6,
    },
    {
      parts: [6],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
