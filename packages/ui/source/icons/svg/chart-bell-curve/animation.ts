import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12.5px 17px',
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
  ],
}
