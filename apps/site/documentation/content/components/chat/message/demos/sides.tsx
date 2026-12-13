import { Message } from '@dotm4x/ui'

export default function Sides() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 'min(32rem, 100%)' }}>
      <Message from="other">
        <Message.Body>
          <Message.Content>Did the deploy finish?</Message.Content>
        </Message.Body>
      </Message>
      <Message from="self">
        <Message.Body>
          <Message.Content>Yes, it went out a minute ago.</Message.Content>
        </Message.Body>
      </Message>
      <Message from="system">
        <Message.Body>
          <Message.Content>Ada left the conversation</Message.Content>
        </Message.Body>
      </Message>
    </div>
  )
}
