import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import { ConversationRoot, ConversationScrollButton } from './parts/sections.js'
import type { ConversationProps } from './types.js'

import './conversation.css'

export type { ConversationProps, ConversationScrollButtonProps } from './types.js'

/**
 * A scrolling list of messages that stays at the latest one while it grows, until someone scrolls
 * up to read. A button then offers the way back. It is announced as a log, so new messages are
 * read out politely without taking the focus.
 */
export interface ConversationComponent extends ForwardRefExoticComponent<
  ConversationProps & RefAttributes<HTMLDivElement>
> {
  /** Shows a button, while the conversation is not at its end, that scrolls back to the latest message. */
  ScrollButton: typeof ConversationScrollButton
}

export const Conversation: ConversationComponent = Object.assign(ConversationRoot, {
  ScrollButton: ConversationScrollButton,
})
