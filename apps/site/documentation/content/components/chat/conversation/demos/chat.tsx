import { Avatar, Composer, Conversation, Markdown, Message, Typing } from '@dotm4x/ui'
import { useState } from 'react'

interface Item {
  id: number
  from: 'self' | 'other'
  text: string
}

export default function Chat() {
  const [items, setItems] = useState<Item[]>([
    { id: 0, from: 'self', text: 'What changed in the last release?' },
    { id: 1, from: 'other', text: 'The **header**, the **footer**, and the order of the `cards`.' },
  ])
  const [busy, setBusy] = useState(false)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        height: 460,
        width: 'min(32rem, 100%)',
      }}
    >
      <div style={{ flex: 1, minHeight: 0 }}>
        <Conversation>
          {items.map((item) => (
            <Message
              key={item.id}
              from={item.from}
              variant={item.from === 'self' ? 'bubble' : 'plain'}
            >
              {item.from === 'other' && (
                <Message.Avatar>
                  <Avatar>
                    <Avatar.Fallback>AI</Avatar.Fallback>
                  </Avatar>
                </Message.Avatar>
              )}
              <Message.Body>
                <Message.Content>
                  {item.from === 'other' ? <Markdown>{item.text}</Markdown> : item.text}
                </Message.Content>
              </Message.Body>
            </Message>
          ))}
          {busy && (
            <Message variant="plain">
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
          )}
          <Conversation.ScrollButton />
        </Conversation>
      </div>
      <Composer
        busy={busy}
        onStop={() => {
          setBusy(false)
        }}
        onSubmit={(text) => {
          setItems((current) => [...current, { id: current.length, from: 'self', text }])
          setBusy(true)
          setTimeout(() => {
            setItems((current) => [
              ...current,
              {
                id: current.length,
                from: 'other',
                text: 'Noted. I will look into it:\n\n- the **header**\n- the **footer**',
              },
            ])
            setBusy(false)
          }, 1200)
        }}
      >
        <Composer.Input />
        <Composer.Actions>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    </div>
  )
}
