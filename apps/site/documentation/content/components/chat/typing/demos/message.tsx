import { Avatar, Message, Typing } from '@dotm4x/ui'

export default function InMessage() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Message>
        <Message.Avatar>
          <Avatar>
            <Avatar.Fallback>AI</Avatar.Fallback>
          </Avatar>
        </Message.Avatar>
        <Message.Body>
          <Message.Content>
            <Typing />
          </Message.Content>
        </Message.Body>
      </Message>
    </div>
  )
}
