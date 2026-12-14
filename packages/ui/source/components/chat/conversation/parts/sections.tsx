import { forwardRef, useCallback, useContext } from 'react'

import { ArrowDown } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/button.js'
import { ScrollArea } from '../../../content/scroll-area/scroll-area.js'
import { assertDefined } from '../../../internal/helpers/assert-defined.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { conversationContext } from '../context.js'
import { useStickToBottom } from '../hooks/use-stick-to-bottom.js'
import { messages } from '../messages.js'
import type { ConversationProps, ConversationScrollButtonProps } from '../types.js'

export const ConversationRoot = forwardRef<HTMLDivElement, ConversationProps>(
  function ConversationRoot(
    {
      'aria-label': ariaLabel,
      children,
      className,
      label,
      onAtBottomChange,
      smooth = true,
      ...props
    },
    ref,
  ) {
    const text = useMessages(messages)
    const { atBottom, contentRef, scrollToBottom, viewportRef } = useStickToBottom(
      smooth,
      onAtBottomChange,
    )
    const attach = useCallback(
      (element: HTMLDivElement | null) => {
        viewportRef(element)

        if (typeof ref === 'function') {
          ref(element)
        } else if (ref) {
          ref.current = element
        }
      },
      [ref, viewportRef],
    )

    return (
      <conversationContext.Provider value={{ atBottom, scrollToBottom }}>
        <ScrollArea
          {...props}
          ref={attach}
          role="log"
          aria-label={ariaLabel ?? label ?? text.label}
          className={classNames('m4x-conversation', className)}
        >
          <div ref={contentRef} className="m4x-conversation__content">
            {children}
          </div>
        </ScrollArea>
      </conversationContext.Provider>
    )
  },
)

export const ConversationScrollButton = forwardRef<
  HTMLButtonElement,
  ConversationScrollButtonProps
>(function ConversationScrollButton({ 'aria-label': ariaLabel, className, label, ...props }, ref) {
  const text = useMessages(messages)
  const { atBottom, scrollToBottom } = assertDefined(
    useContext(conversationContext),
    'Conversation.ScrollButton must be rendered inside Conversation.',
  )

  return (
    <div className="m4x-conversation__scroll" data-hidden={atBottom || undefined} inert={atBottom}>
      <Button
        {...props}
        ref={ref}
        aria-label={ariaLabel ?? label ?? text.scrollToBottom}
        className={classNames('m4x-conversation__scroll-button', className)}
        size="icon"
        variant="outline"
        onClick={scrollToBottom}
      >
        <ArrowDown aria-hidden="true" />
      </Button>
    </div>
  )
})
