import { createContext } from 'react'

export interface ComposerState {
  busy: boolean
  canSubmit: boolean
  disabled: boolean
  submitOnEnter: boolean
  value: string
  change: (value: string) => void
  stop: () => void
  submit: () => void
}

export const composerContext = createContext<ComposerState | null>(null)
