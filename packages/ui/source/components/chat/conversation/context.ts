import { createContext } from 'react'

export interface ConversationState {
  atBottom: boolean
  scrollToBottom: () => void
}

export const conversationContext = createContext<ConversationState | null>(null)
