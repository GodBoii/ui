import { Button, Message } from '@dotm4x/ui'
import { useState } from 'react'

export default function Sides() {
  const [visible, setVisible] = useState(true)
  const [presence, setPresence] = useState<'present' | 'exiting'>('present')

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
      <Button
        size="small"
        style={{ alignSelf: 'flex-start' }}
        variant="outline"
        onClick={() => {
          if (visible) {
            setPresence('exiting')
          } else {
            setPresence('present')
            setVisible(true)
          }
        }}
      >
        {visible ? 'Remove notice' : 'Show notice'}
      </Button>
      {visible && (
        <Message
          from="system"
          onExitComplete={() => {
            setVisible(false)
          }}
          presence={presence}
        >
          <Message.Body>
            <Message.Content>Ada left the conversation</Message.Content>
          </Message.Body>
        </Message>
      )}
    </div>
  )
}
