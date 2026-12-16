import type { PreviewCard } from '@base-ui/react/preview-card'
import { createContext, type ReactNode, type RefObject } from 'react'

import type { TabStripGroup } from './types.js'

export interface TabStripState {
  blockedHover: { current: string | null }
  bounds: RefObject<HTMLDivElement | null>
  closable: boolean
  groupable: boolean
  groups: readonly TabStripGroup[]
  indicator: string
  previewHandle: ReturnType<typeof PreviewCard.createHandle<TabStripPreviewPayload>>
  order: readonly string[]
  pinnable: boolean
  pinned: readonly string[]
  selected: string | null
  addToGroup: (value: string, group: string) => void
  close: (values: string[]) => void
  groupOf: (value: string) => TabStripGroup | undefined
  move: (value: string, label: string, target: number) => void
  moved: { current: string | null }
  newGroup: (value: string) => void
  removeFromGroup: (value: string) => void
  togglePin: (value: string) => void
}

export interface TabStripPreviewPayload {
  id: string
  icon: ReactNode
  label: string
  content: ReactNode
}

export const tabStripContext = createContext<TabStripState | null>(null)
