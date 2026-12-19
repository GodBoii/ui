import { Button, Inline, Message, type MessagePart, Stack } from '@dotm4x/ui'

interface PollPart {
  readonly type: 'poll'
  readonly question: string
  readonly options: readonly string[]
}

const parts: (MessagePart | PollPart)[] = [
  { type: 'text', text: 'Quick question before I continue:' },
  { type: 'poll', question: 'Which format do you prefer?', options: ['PDF', 'Slides', 'Both'] },
]

export default function Extending() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Message>
        <Message.Body>
          <Message.Content>
            <Message.Parts
              parts={parts}
              renderers={{
                poll: (part) => (
                  <Stack gap={2}>
                    <strong>{part.question}</strong>
                    <Inline gap={2}>
                      {part.options.map((option) => (
                        <Button key={option} size="small" variant="outline">
                          {option}
                        </Button>
                      ))}
                    </Inline>
                  </Stack>
                ),
              }}
            />
          </Message.Content>
        </Message.Body>
      </Message>
    </div>
  )
}
