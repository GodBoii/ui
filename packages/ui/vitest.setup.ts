import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

import '@testing-library/jest-dom/vitest'

// Tests that run in the node environment, such as server rendering, have no DOM to patch.
if (typeof window !== 'undefined') {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class {
      public observe(): void {
        return undefined
      }

      public unobserve(): void {
        return undefined
      }

      public disconnect(): void {
        return undefined
      }
    }
  }

  if (typeof Element.prototype.getAnimations === 'undefined') {
    Element.prototype.getAnimations = () => []
  }

  afterEach(() => {
    cleanup()
  })

  for (const method of [
    'hasPointerCapture',
    'setPointerCapture',
    'releasePointerCapture',
  ] as const) {
    if (typeof Element.prototype[method] === 'undefined') {
      Element.prototype[method] = (): boolean => false
    }
  }

  // jsdom does not implement scrollTo and logs a noisy "Not implemented" error when a component calls it.
  window.scrollTo = (): void => undefined
}
