import type { Meta, StoryObj } from '@storybook/react-vite'

import { Avatar } from '../../content/avatar/avatar.js'
import { Message } from '../message/message.js'

import { Typing } from './typing.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Shows that someone, or an assistant, is writing an answer, with three dots that rise in turn.',
      },
    },
  },
  title: 'Components/Chat/Typing',
  component: Typing,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Accessible name of the status when there are no children.',
    },
  },
} satisfies Meta<typeof Typing>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The dots alone, named `Typing` for assistive technology.',
      },
    },
  },
}

export const WithName: StoryCase = {
  name: 'Named',
  parameters: {
    docs: {
      description: {
        story: 'Text beside the dots is shown and also names the status.',
      },
    },
  },
  render: (args) => <Typing {...args}>Ada is typing</Typing>,
}

export const InMessage: StoryCase = {
  name: 'In a message',
  parameters: {
    docs: {
      description: {
        story: 'Place it where the answer will appear, inside the content of a message.',
      },
    },
  },
  render: (args) => (
    <Message>
      <Message.Avatar>
        <Avatar>
          <Avatar.Fallback>AI</Avatar.Fallback>
        </Avatar>
      </Message.Avatar>
      <Message.Body>
        <Message.Content>
          <Typing {...args} />
        </Message.Content>
      </Message.Body>
    </Message>
  ),
}
