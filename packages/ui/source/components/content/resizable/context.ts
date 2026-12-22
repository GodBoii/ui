import { createContext, useContext } from 'react'

import type { Axis, PanelRegistration } from './helpers/group.js'
import type { Layout } from './helpers/layout.js'

/** What a handle reports about the panel before it. */
export interface HandleAria {
  controls: string
  max: number | undefined
  min: number | undefined
  now: number
}

export interface HandleRegistration {
  disabled: boolean | undefined
  element: HTMLElement
  id: string
}

export interface GroupContextValue {
  /** What each handle reports, by its id. */
  aria: { readonly [id: string]: HandleAria | undefined }
  axis: Axis
  /** Whether the whole group is disabled. */
  disabled: boolean
  /** The id of the handle being dragged, if any. */
  dragging: string | undefined
  /** The layout asked for at the start, before the panels are measured. */
  firstLayout: Layout | undefined
  layout: Layout | undefined
  handlers: {
    doubleClick: (id: string) => void
    endDrag: (id: string, event: { clientX: number; clientY: number }, commit: boolean) => void
    key: (id: string, key: string, shift: boolean) => boolean
    moveDrag: (id: string, event: { clientX: number; clientY: number }) => void
    /** Starts dragging the handle, and says whether it did. */
    startDrag: (id: string, event: { clientX: number; clientY: number }) => boolean
  }
  registerHandle: (handle: HandleRegistration) => () => void
  registerPanel: (panel: PanelRegistration) => () => void
}

export const groupContext = createContext<GroupContextValue | undefined>(undefined)

export function useGroupContext(): GroupContextValue {
  const context = useContext(groupContext)

  if (!context) {
    throw new Error('Resizable.Panel and Resizable.Handle belong inside a Resizable.')
  }

  return context
}
