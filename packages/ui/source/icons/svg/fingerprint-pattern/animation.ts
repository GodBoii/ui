import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '16.5px 8.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'],
      },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '4px 10.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.1,
      duration: 0.55,
    },
    {
      parts: [2],
      origin: '14.5px 14.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.17,
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '8px 10px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.24,
      duration: 0.55,
    },
    {
      parts: [4],
      origin: '8.5px 16.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.31,
      duration: 0.55,
    },
    {
      parts: [5],
      origin: '13px 15.5px',
      keyframes: {
        transform: ['scale(1)', 'scale(0.6)', 'scale(1.18)', 'scale(1)'],
      },
      delay: 0.38,
      duration: 0.55,
    },
  ],
}
