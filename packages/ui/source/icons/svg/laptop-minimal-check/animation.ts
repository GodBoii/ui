import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 15px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.15)', 'scaleY(1.08)', 'scaleY(1)'],
      },
      duration: 0.75,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: ['scaleX(1)', 'scaleX(1.08)', 'scaleX(1)'],
      },
      delay: 0.5,
      duration: 0.35,
    },
    {
      parts: [2],
      origin: '12px 10px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.12,
      duration: 0.55,
    },
  ],
}
