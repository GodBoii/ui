import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState } from 'react'

import { Button } from '../../actions/button/button.js'
import { DropdownMenu } from '../../overlays/dropdown-menu/dropdown-menu.js'

import { Composer } from './composer.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The place where people write a message and send it. It sends with Enter, grows with its text, and turns the send button into a stop button while an answer is on its way.',
      },
    },
  },
  title: 'Components/Chat/Composer',
  component: Composer,
  tags: ['autodocs'],
  argTypes: {
    busy: { control: 'boolean', description: 'Whether an answer is on its way.' },
    disabled: { control: 'boolean', description: 'Whether the composer cannot be used.' },
    allowEmpty: { control: 'boolean', description: 'Whether an empty text can be sent.' },
    submitOnEnter: {
      control: 'boolean',
      description: 'Enter sends when true. Otherwise Ctrl or Cmd and Enter sends.',
    },
  },
  args: { onSubmit: () => undefined },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(32rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Composer>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Write and press Enter to send, or Shift and Enter for a new line.',
      },
    },
  },
  render: (args) => (
    <Composer {...args}>
      <Composer.Input />
      <Composer.Actions>
        <Composer.Submit />
      </Composer.Actions>
    </Composer>
  ),
}

export const Busy: StoryCase = {
  args: { busy: true, defaultValue: 'Summarize the last three releases' },
  parameters: {
    docs: {
      description: {
        story:
          'While `busy`, the button stops the answer through `onStop`, and Enter sends nothing.',
      },
    },
  },
  render: (args) => (
    <Composer {...args}>
      <Composer.Input />
      <Composer.Actions>
        <Composer.Submit />
      </Composer.Actions>
    </Composer>
  ),
}

export const Attachments: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'The plus opens a menu that is yours. Here it picks files, which travel with the message, so `allowEmpty` lets someone send them without text.',
      },
    },
  },
  render: (args) => {
    const [files, setFiles] = useState<string[]>(['report-q1.pdf'])
    const picker = useRef<HTMLInputElement>(null)

    return (
      <Composer {...args} allowEmpty={files.length > 0}>
        {files.length > 0 && (
          <Composer.Attachments aria-label="Attachments">
            {files.map((name) => (
              <Composer.Attachment
                key={name}
                name={name}
                onRemove={() => {
                  setFiles(files.filter((file) => file !== name))
                }}
              />
            ))}
          </Composer.Attachments>
        )}
        <Composer.Input />
        <Composer.Actions>
          <DropdownMenu>
            <DropdownMenu.Trigger>
              <Composer.Add label="Add" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content side="top">
              <DropdownMenu.Item
                onClick={() => {
                  picker.current?.click()
                }}
              >
                Upload files
              </DropdownMenu.Item>
              <DropdownMenu.Item>Take a screenshot</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
          <input
            ref={picker}
            hidden
            multiple
            type="file"
            onChange={(event) => {
              setFiles([
                ...files,
                ...Array.from(event.currentTarget.files ?? []).map((file) => file.name),
              ])
              event.currentTarget.value = ''
            }}
          />
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    )
  },
}

export const Controls: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'The row below the field holds whatever controls your app needs, in any order. Only the send button keeps its place, at the end.',
      },
    },
  },
  render: (args) => {
    const [search, setSearch] = useState(false)

    return (
      <Composer {...args}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Add onClick={() => undefined} />
          <Button
            aria-pressed={search}
            size="small"
            variant={search ? 'secondary' : 'ghost'}
            onClick={() => {
              setSearch(!search)
            }}
          >
            Search the web
          </Button>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    )
  },
}

export const Controlled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Hold the text yourself with `value` and `onValueChange`. After a send, the composer asks for an empty text.',
      },
    },
  },
  render: (args) => {
    const [value, setValue] = useState('')

    return (
      <Composer {...args} value={value} onValueChange={setValue}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    )
  },
}
