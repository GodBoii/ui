import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { RefreshCw, ThumbsDown, ThumbsUp } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { CopyButton } from '../../actions/copy-button/copy-button.js'
import { Avatar } from '../../content/avatar/avatar.js'

import { Message, type MessagePart } from './message.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'One message of a conversation. It lays out an avatar, a header, the content, and actions, and shows what the message is made of through parts that you can extend.',
      },
    },
  },
  title: 'Components/Chat/Message',
  component: Message,
  tags: ['autodocs'],
  argTypes: {
    from: {
      control: 'inline-radio',
      description: 'Who the message comes from. It sets the side and the colors.',
      options: ['self', 'other', 'system'],
    },
    variant: {
      control: 'inline-radio',
      description: 'Whether the content sits on a surface or on the page.',
      options: ['bubble', 'plain'],
    },
    presence: {
      control: 'inline-radio',
      description: 'Whether the message is leaving the conversation.',
      options: ['present', 'exiting'],
    },
  },
  args: { from: 'other', variant: 'bubble' },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(32rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Message>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Compose the avatar, a header, and the content. The time follows the language of the page.',
      },
    },
  },
  render: (args) => (
    <Message {...args}>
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
  ),
}

export const Sides: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          '`self` sits at the end with the primary color, `other` at the start, and `system` is centered and quiet.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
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
  ),
}

export const Presence: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Mount the notice to see it enter, then remove it and bring it back to see both motions.',
      },
    },
  },
  render: () => {
    const [visible, setVisible] = useState(true)
    const [presence, setPresence] = useState<'present' | 'exiting'>('present')

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          inlineSize: 'min(32rem, 90vw)',
        }}
      >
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
  },
}

export const Plain: StoryCase = {
  args: { variant: 'plain' },
  parameters: {
    docs: {
      description: {
        story:
          'The plain variant leaves the content on the page, the way assistants usually answer.',
      },
    },
  },
  render: (args) => (
    <Message {...args}>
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
  ),
}

export const Actions: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'The actions appear when the message is hovered or holds the focus, and a highlight follows each action. They stay visible without a pointer.',
      },
    },
  },
  render: (args) => (
    <Message {...args} variant="plain">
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
  ),
}

const parts: MessagePart[] = [
  { type: 'text', text: 'Here is the report, and the chart that goes with it.' },
  {
    type: 'image',
    alt: 'Bars that grow from January to March',
    src: 'data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27240%27 height=%2796%27%3E%3Crect width=%27240%27 height=%2796%27 fill=%27%23e5e5e5%27/%3E%3Crect x=%2720%27 y=%2760%27 width=%2740%27 height=%2736%27 fill=%27%23525252%27/%3E%3Crect x=%27100%27 y=%2740%27 width=%2740%27 height=%2756%27 fill=%27%23525252%27/%3E%3Crect x=%27180%27 y=%2716%27 width=%2740%27 height=%2780%27 fill=%27%23525252%27/%3E%3C/svg%3E',
  },
  { type: 'file', name: 'report-q1.pdf', href: '#report' },
]

export const Parts: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          '`Message.Parts` shows each part with the renderer of its type. Text, image, and file come built in.',
      },
    },
  },
  render: (args) => (
    <Message {...args}>
      <Message.Body>
        <Message.Content>
          <Message.Parts parts={parts} />
        </Message.Content>
      </Message.Body>
    </Message>
  ),
}

interface PollPart {
  readonly type: 'poll'
  readonly question: string
  readonly options: readonly string[]
}

const custom: (MessagePart | PollPart)[] = [
  { type: 'text', text: 'Quick question before I continue:' },
  { type: 'poll', question: 'Which format do you prefer?', options: ['PDF', 'Slides', 'Both'] },
]

export const Extending: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Register a renderer for a type of your own, here with `renderers`, or once for every message with `Message.Renderers`.',
      },
    },
  },
  render: (args) => (
    <Message {...args}>
      <Message.Body>
        <Message.Content>
          <Message.Parts
            parts={custom}
            renderers={{
              poll: (part) => (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <strong>{part.question}</strong>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {part.options.map((option) => (
                      <Button key={option} size="small" variant="outline">
                        {option}
                      </Button>
                    ))}
                  </div>
                </div>
              ),
            }}
          />
        </Message.Content>
      </Message.Body>
    </Message>
  ),
}
