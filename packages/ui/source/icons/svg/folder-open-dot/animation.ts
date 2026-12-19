import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 18px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.72)', 'scaleY(1.08)', 'scaleY(1)'],
      },
      duration: 0.75,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -1.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '13px 14px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
