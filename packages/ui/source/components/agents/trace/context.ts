import { createContext } from 'react'

import type { TraceStatus } from './types.js'

export interface TraceState {
  expandable: boolean
  status: TraceStatus
}

export const traceContext = createContext<TraceState>({ expandable: true, status: 'pending' })
