import { Conversation, Message } from '@dotm4x/ui'

const messages = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  from: index % 2 === 0 ? ('self' as const) : ('other' as const),
  text:
    index % 2 === 0
      ? `Question ${String(index / 2 + 1)}: what changed in the last release?`
      : 'The header, the footer, and the order of the cards. Nothing else moved.',
}))

export default function Default() {
  return (
    <div style={{ height: 360, width: 'min(32rem, 100%)' }}>
      <Conversation>
        {messages.map((message) => (
          <Message key={message.id} from={message.from}>
            <Message.Body>
              <Message.Content>{message.text}</Message.Content>
            </Message.Body>
          </Message>
        ))}
        <Conversation.ScrollButton />
      </Conversation>
    </div>
  )
}
