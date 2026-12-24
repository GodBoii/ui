import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'

import { Button } from '../../actions/button/button.js'

import { Reasoning } from './reasoning.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The thinking of an assistant: open while it thinks, closed when it is done, and readable by anyone who wants to.',
      },
    },
  },
  title: 'Components/Agents/Reasoning',
  component: Reasoning,
  tags: ['autodocs'],
  argTypes: {
    streaming: { control: 'boolean', description: 'Whether the assistant is still thinking.' },
    duration: { control: 'number', description: 'How long it thought, in seconds.' },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(28rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Reasoning>

export default meta

type StoryCase = StoryObj<typeof meta>

const thoughts =
  'The question asks about the header. I should check the component first, then the styles that it uses, before I answer.'

export const Default: StoryCase = {
  args: { duration: 4 },
  parameters: {
    docs: {
      description: {
        story: 'Once the thinking is over, it is closed and says how long it took.',
      },
    },
  },
  render: (args) => <Reasoning {...args}>{thoughts}</Reasoning>,
}

export const Streaming: StoryCase = {
  args: { streaming: true },
  parameters: {
    docs: {
      description: {
        story: 'While the assistant thinks, the section is open and shows a spinner.',
      },
    },
  },
  render: (args) => <Reasoning {...args}>{thoughts}</Reasoning>,
}

export const Lifecycle: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Press the button: it thinks for a few seconds, then closes by itself and counts them.',
      },
    },
  },
  render: () => {
    const [seconds, setSeconds] = useState<number | null>(null)
    const [thinking, setThinking] = useState(false)

    useEffect(() => {
      if (!thinking) {
        return undefined
      }

      const timer = setInterval(() => {
        setSeconds((current) => (current ?? 0) + 1)
      }, 1000)

      return () => {
        clearInterval(timer)
      }
    }, [thinking])

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            size="small"
            variant="outline"
            onClick={() => {
              setSeconds(0)
              setThinking(true)
            }}
          >
            Think
          </Button>
          <Button
            disabled={!thinking}
            size="small"
            variant="outline"
            onClick={() => {
              setThinking(false)
            }}
          >
            Done
          </Button>
        </div>
        {seconds !== null && (
          <Reasoning duration={seconds} streaming={thinking}>
            {thoughts}
          </Reasoning>
        )}
      </div>
    )
  },
}
