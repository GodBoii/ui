import { Avatar, Message } from '@dotm4x/ui'

export default function Plain() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Message variant="plain">
        <Message.Avatar>
          <Avatar>
            <Avatar.Fallback>AI</Avatar.Fallback>
          </Avatar>
        </Message.Avatar>
        <Message.Body>
          <Message.Content>
            Three things changed: the header, the footer, and the order of the cards.
          </Message.Content>
        </Message.Body>
      </Message>
    </div>
  )
}
