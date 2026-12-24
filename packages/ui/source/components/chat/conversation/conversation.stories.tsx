import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Avatar } from '../../content/avatar/avatar.js'
import { Markdown } from '../../content/markdown/markdown.js'
import { Composer } from '../composer/composer.js'
import { Message } from '../message/message.js'
import { Typing } from '../typing/typing.js'

import { Conversation } from './conversation.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A scrolling list of messages that stays at the latest one while it grows, until someone scrolls up to read. It is announced as a log.',
      },
    },
  },
  title: 'Components/Chat/Conversation',
  component: Conversation,
  tags: ['autodocs'],
  argTypes: {
    smooth: {
      control: 'boolean',
      description: 'Whether the button that goes back to the end scrolls with an animation.',
    },
  },
} satisfies Meta<typeof Conversation>

export default meta

type StoryCase = StoryObj<typeof meta>

const history = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  from: index % 2 === 0 ? ('self' as const) : ('other' as const),
  text:
    index % 2 === 0
      ? `Question ${String(index / 2 + 1)}: what changed in the last release?`
      : 'The header, the footer, and the order of the cards. Nothing else moved.',
}))

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'It opens at the latest message. Scroll up and the button offers the way back.',
      },
    },
  },
  render: (args) => (
    <div style={{ blockSize: 360, inlineSize: 'min(32rem, 90vw)' }}>
      <Conversation {...args}>
        {history.map((item) => (
          <Message key={item.id} from={item.from}>
            <Message.Body>
              <Message.Content>{item.text}</Message.Content>
            </Message.Body>
          </Message>
        ))}
        <Conversation.ScrollButton />
      </Conversation>
    </div>
  ),
}

export const Chat: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'The three components together: send a message, and the answer arrives while the conversation follows it.',
      },
    },
  },
  render: (args) => {
    const [items, setItems] = useState(history.slice(0, 4))
    const [busy, setBusy] = useState(false)

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          blockSize: 460,
          inlineSize: 'min(32rem, 90vw)',
        }}
      >
        <div style={{ flex: 1, minBlockSize: 0 }}>
          <Conversation {...args}>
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
  },
}
