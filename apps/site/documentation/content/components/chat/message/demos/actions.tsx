import { Button, CopyButton, Message } from '@dotm4x/ui'
import { RefreshCw, ThumbsDown, ThumbsUp } from '@dotm4x/ui/icons'

export default function Actions() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Message variant="plain">
        <Message.Body>
          <Message.Content>Hover this message, or tab into it, to see its actions.</Message.Content>
          <Message.Actions>
            <CopyButton
              showLabel={false}
              size="icon-small"
              value="Hover this message"
              variant="ghost"
            />
            <Button aria-label="Good answer" size="icon-small" variant="ghost">
              <ThumbsUp />
            </Button>
            <Button aria-label="Bad answer" size="icon-small" variant="ghost">
              <ThumbsDown />
            </Button>
            <Button aria-label="Try again" size="icon-small" variant="ghost">
              <RefreshCw />
            </Button>
          </Message.Actions>
        </Message.Body>
      </Message>
    </div>
  )
}
