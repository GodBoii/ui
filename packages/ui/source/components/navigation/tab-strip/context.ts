import { createContext, type RefObject } from 'react'

import type { TabStripGroup } from './types.js'

export interface TabStripState {
  bounds: RefObject<HTMLDivElement | null>
  closable: boolean
  groupable: boolean
  groups: readonly TabStripGroup[]
  indicator: string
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

export const tabStripContext = createContext<TabStripState | null>(null)
