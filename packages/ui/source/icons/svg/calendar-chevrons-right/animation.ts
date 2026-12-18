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
      origin: '12px 15.5px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.84px, 0px)',
          'translate(-0.21px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [5],
      origin: '12px 15.5px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.84px, 0px)',
          'translate(-0.21px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
