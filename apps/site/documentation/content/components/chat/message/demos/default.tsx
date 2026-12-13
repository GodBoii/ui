import { Avatar, Message } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Message from="other">
        <Message.Avatar>
          <Avatar>
            <Avatar.Fallback>AL</Avatar.Fallback>
          </Avatar>
        </Message.Avatar>
        <Message.Body>
          <Message.Header>
            Ada Lovelace <Message.Time value="2026-03-02T09:41:00Z" />
          </Message.Header>
          <Message.Content>The engine is ready. Shall we run the first program?</Message.Content>
        </Message.Body>
      </Message>
    </div>
  )
}
